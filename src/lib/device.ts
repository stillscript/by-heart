import { useEffect, useState, type RefObject } from 'react';
import { saved, type RunningTimer } from './store.ts';

/** Opened from the home screen rather than in a browser tab. */
export const installed = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;

/** Asks the browser never to clear our data by itself, and reports whether it agreed. */
export function useKept() {
  const [kept, setKept] = useState<boolean>();
  useEffect(() => void navigator.storage?.persist?.().then(setKept, () => setKept(false)), []);
  return kept;
}

/** Keeps the screen on. The browser drops the lock whenever the app is hidden, so ask again on return. */
export function useWakeLock() {
  const [awake, setAwake] = useState(true);
  useEffect(() => {
    let lock: Promise<WakeLockSentinel | undefined> | undefined;
    const ask = () => {
      if (document.visibilityState !== 'visible') return;
      lock = Promise.resolve(navigator.wakeLock?.request('screen')).catch(() => undefined);
      void lock.then(got => setAwake(!!got));
    };
    ask();
    document.addEventListener('visibilitychange', ask);
    return () => {
      document.removeEventListener('visibilitychange', ask);
      void lock?.then(got => got?.release());
    };
  }, []);
  return awake;
}

/** The time, kept current while the page sits open. 0 stops the clock. */
export function useNow(every: number) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!every) return;
    const tick = () => setNow(Date.now());
    tick();
    const t = setInterval(tick, every);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [every]);
  return now;
}

let audio: AudioContext | undefined;

/** Phones only allow sound after a tap, so any tap during a cook gets it ready, including the first one after a reload. */
export function unlockSound() {
  if (!saved().cooking) return;
  const session = (navigator as { audioSession?: { type: string } }).audioSession;
  if (session) session.type = 'playback'; // rings even with the silent switch on
  audio ??= new AudioContext();
  void audio.resume();
}

function chime() {
  if (audio?.state !== 'running') return;
  [880, 1175, 1568].forEach((pitch, i) => {
    const at = audio!.currentTime + i * 0.18;
    const tone = audio!.createOscillator();
    const gain = audio!.createGain();
    tone.frequency.value = pitch;
    gain.gain.setValueAtTime(0.5, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + 0.6);
    tone.connect(gain).connect(audio!.destination);
    tone.start(at);
    tone.stop(at + 0.6);
  });
}

/** Rings every three seconds, for up to two minutes, until every finished timer in the list is dealt with. */
export function useAlarm(ringing: RunningTimer[]) {
  const key = ringing.map(t => t.id + t.end).join();
  useEffect(() => {
    if (!key) return;
    chime();
    let left = 40;
    const t = setInterval(() => (left-- > 0 ? chime() : clearInterval(t)), 3000);
    return () => clearInterval(t);
  }, [key]);
}

/** Keeps the line you were reading in place when folding reflows a long page. */
export function useReadingPlace(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current!;
    const mounted = new AbortController();
    const scroller = root.closest('dialog') ?? document.scrollingElement!;
    let line: Element | undefined;
    let top = 0;
    let settled = 0;
    const note = () => {
      if (performance.now() - settled < 250) return; // our own move
      line = scroller.scrollTop > 0 ? [...root.querySelectorAll('article h2, article li, dialog h2, dialog li')].find(e => e.getBoundingClientRect().top >= 0) : undefined;
      top = line?.getBoundingClientRect().top ?? 0;
    };
    const settle = () => {
      settled = performance.now();
      if (line) scroller.scrollTop += line.getBoundingClientRect().top - Math.min(top, innerHeight / 2);
    };
    addEventListener('scroll', note, { capture: true, signal: mounted.signal });
    addEventListener('resize', settle, { signal: mounted.signal });
    return () => mounted.abort();
  }, [ref]);
}

/** A wet knuckle often taps twice. Drop the second tap in the same spot, so it can't skip a step or stop a timer. */
export function ignoreDoubleTaps() {
  let last = { t: -1e4, x: 0, y: 0 };
  addEventListener('click', e => {
    const again = e.timeStamp - last.t < 400 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 40;
    if (again && e.detail && !(e.target as Element).closest('[data-repeat]')) {
      e.preventDefault();
      e.stopPropagation();
    } else last = { t: e.timeStamp, x: e.clientX, y: e.clientY };
  }, true);
}

/** Offline files. A new version waits until nothing is cooking, then takes over with one reload. */
export function startOffline() {
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return;
  void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).then(reg => {
    const hadOne = !!navigator.serviceWorker.controller;
    const swap = () => {
      const c = saved().cooking;
      if (reg.waiting && (!c || (c.away && !c.timers.length))) reg.waiting.postMessage('take-over');
    };
    navigator.serviceWorker.addEventListener('controllerchange', () => hadOne && location.reload());
    reg.addEventListener('updatefound', () => reg.installing?.addEventListener('statechange', swap));
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') return;
      swap();
      void reg.update().catch(() => {}); // offline is fine
    });
    swap();
  });
}
