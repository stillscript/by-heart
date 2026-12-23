import { useEffect, useState, type ReactNode } from 'react';
import { useAlarm } from '../lib/device.ts';
import { cook, type RunningTimer } from '../lib/store.ts';
import { Icon } from './Icon.tsx';

const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

function useNow(on: boolean) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!on) return;
    const tick = () => setNow(Date.now());
    tick();
    const t = setInterval(tick, 500);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [on]);
  return now;
}

interface Props {
  timers: RunningTimer[];
  /** Opens the step that says what to do when this timer rings, if it isn't the one showing. */
  goTo?: (t: RunningTimer) => (() => void) | undefined;
  children?: ReactNode;
}

/** Every running timer, soonest first. Each keeps its end time, so a paused app stays correct. */
export function Timers({ timers, goTo, children }: Props) {
  const now = useNow(timers.length > 0);
  const [open, setOpen] = useState<string>();
  // Finishing changes the key, so an open timer closes itself and rings like any other.
  const key = (t: RunningTimer) => `${t.id} ${t.end <= now}`;
  useAlarm(timers.filter(t => t.end <= now && key(t) !== open));

  const change = (id: string, end?: number) => {
    cook({ timers: timers.flatMap(t => (t.id !== id ? t : end ? { ...t, end } : [])) });
    setOpen(end ? `${id} false` : undefined);
  };

  return (
    <section className="timers" aria-label="Timers">
      {children}
      {timers.toSorted((a, b) => a.end - b.end).map(t => {
        const over = Math.floor((now - t.end) / 60000);
        const done = t.end <= now;
        const jump = goTo?.(t);
        const face = <><span>{t.name}{over > 0 && <small>{over} min ago</small>}</span><b>{done ? 'Done' : clock(t.end - now)}</b></>;
        if (open !== key(t)) return <button key={t.id} className={`timer h${t.heat}${done ? ' done' : ''}`} onClick={() => setOpen(key(t))}>{face}</button>;
        return (
          <div key={t.id} className={`timer-edit h${t.heat}`} role="group" aria-label={`${t.name} timer`}>
            <p>{face}</p>
            {jump && <button onClick={() => (setOpen(undefined), jump())}>Go to step</button>}
            <button data-repeat autoFocus onClick={() => change(t.id, Math.max(t.end, Date.now()) + 60000)}>+1 min</button>
            <button onClick={() => change(t.id)}>{done ? 'OK' : 'Stop'}</button>
            <button onClick={() => setOpen(undefined)} aria-label="Close"><Icon n="close" /></button>
          </div>
        );
      })}
      <p className="unseen" role="status">{timers.filter(t => t.end <= now).map(t => `${t.name} timer done.`).join(' ')}</p>
    </section>
  );
}
