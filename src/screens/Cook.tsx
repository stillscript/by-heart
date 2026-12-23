import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Recipe, Step } from '../data/types.ts';
import { ingredients } from '../data/ingredients.ts';
import { tools } from '../data/kitchen.ts';
import { temps, type TempKey } from '../data/temps.ts';
import { amount, at, heatOf, stepsFor } from '../lib/recipe.ts';
import { cook, save, type Cooking } from '../lib/store.ts';
import { Icon } from '../ui/Icon.tsx';
import { Station } from '../ui/Station.tsx';

const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

function useNow(on: boolean) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!on) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [on]);
  return now;
}

export function Cook({ recipe, cooking }: { recipe: Recipe; cooking: Cooking }) {
  const { servings: n, method, timers, counter } = cooking;
  const steps = stepsFor(recipe, method, n);
  const i = Math.min(cooking.step, steps.length - 1);
  const step = steps[i];
  const heat = step.heat && at(step.heat, n);
  const now = useNow(timers.length > 0);
  const timerNames = new Set(steps.flatMap(s => s.timers?.map(t => t.name) ?? []));
  const help = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<string>();
  const last = i === steps.length - 1;

  // A step's timers all begin at the same moment, so one tap starts them together.
  const waiting = step.timers?.filter(t => !timers.some(x => x.id === t.id)) ?? [];
  const start = () => cook({
    timers: [...timers, ...waiting.map(t => ({ id: t.id, name: t.name, end: Date.now() + at(t.min, n) * 60000, heat: heatOf(heat) }))],
  });
  const end = (id: string) => cook({ timers: timers.filter(x => x.id !== id) });
  const add = (id: string) => cook({ timers: timers.map(x => (x.id === id ? { ...x, end: Math.max(x.end, Date.now()) + 60000 } : x)) });

  const words = (s: Step, live = true): ReactNode[] => at(s.text, n).split(/(\{\w+:\w+\}[.,]?|\b[A-Z][a-z ]+(?= timer\b))/).map((bit, k) => {
    const [, kind, id, stop] = bit.match(/^\{(\w+):(\w+)\}([.,]?)$/) ?? [];
    if (/^[A-Z][a-z ]+$/.test(bit) && timerNames.has(bit)) return <b key={k}>{bit}</b>;
    if (kind === 'temp') return <b key={k}>{temps[id as TempKey].safe}{stop}</b>;
    const t = kind === 'timer' && s.timers?.find(x => x.id === id);
    if (!t) return bit;
    const time = `${at(t.min, n)} minutes`;
    return live ? <span key={k} className="hold"><button className="time" onClick={start}>{time}</button>{stop}</span> : time + stop;
  });
  const soonest = timers.toSorted((a, b) => a.end - b.end);

  const begin = waiting.length > 0 && (
    <button className="start" onClick={start}>
      <Icon n="clock" size={28} />
      <span>{waiting.length > 1 ? 'Start both timers' : 'Start timer'}<small>{waiting.map(t => `${t.name} ${at(t.min, n)} min`).join(', ')}</small></span>
    </button>
  );

  return (
    <main className={counter ? 'cook counter' : 'cook'}>
      <header className="cook-bar">
        <button className="round" aria-label="Leave cooking" onClick={() => save({ cooking: null })}><Icon n="close" /></button>
        <div className="progress" role="img" aria-label={`Step ${i + 1} of ${steps.length}`}>
          <span>{i + 1} <i>of {steps.length}</i></span>
          <div className="track"><div style={{ transform: `scaleX(${(i + 1) / steps.length})` }} /></div>
        </div>
        <button className="round stand" aria-pressed={!!counter} aria-label="Counter mode" onClick={() => cook({ counter: !counter })}><Icon n="stand" /></button>
      </header>

      <div className="cook-page" key={step.id}>
        <section className="say">
          <p className="part"><b>{step.part}</b> {step.hands === 'on' ? 'Hands-on' : 'Hands-off'}{step.pan && `, ${tools[step.pan].name.toLowerCase()}`}</p>
          <h1>{words(step)}</h1>
          {!counter && begin}
          {step.cue && <p className="cue"><Icon n="eye" size={28} /><span>{step.cue}</span></p>}
          {step.why && <details className="why"><summary>Why</summary><p>{step.why}</p></details>}
        </section>
        <section className="bench">
          {step.check && <Check {...step.check} />}
          {heat && <Station heat={heat} />}
          {step.uses && (
            <ul className="uses">
              {step.uses.map(u => {
                const a = amount(u.ing, at(u.g, n));
                return (
                  <li key={u.ing}>
                    <span className="qty">{a.main}</span>
                    <span>{ingredients[u.ing].name}<small>{[a.also, u.cut].filter(Boolean).join(', ')}</small></span>
                  </li>
                );
              })}
            </ul>
          )}
          {!last && <p className="ahead"><b>After this</b> {words(steps[i + 1], false)}</p>}
        </section>
        <span className="more" aria-hidden="true">More<Icon n="next" size={18} /></span>
      </div>

      <section className="timers" aria-label="Timers">
        {counter && begin}
        {soonest.map(t => {
          const done = t.end <= now;
          return open === t.id ? (
            <div key={t.id} className="timer-edit">
              <button onClick={() => (add(t.id), setOpen(undefined))}>+1 min</button>
              <button onClick={() => (end(t.id), setOpen(undefined))}>Stop</button>
              <button onClick={() => setOpen(undefined)} aria-label="Close timer options"><Icon n="close" /></button>
            </div>
          ) : (
            <button key={t.id} className={`timer hot h${t.heat}${done ? ' done' : ''}`} onClick={() => setOpen(t.id)}>
              <span>{t.name}</span><b>{done ? 'Done' : clock(t.end - now)}</b>
            </button>
          );
        })}
      </section>

      <nav className="cook-nav">
        <button className="prev" disabled={i === 0} aria-label="Back" onClick={() => cook({ step: i - 1 })}><Icon n="back" size={30} /></button>
        <button className="oops" onClick={() => help.current?.showModal()}>Something’s wrong</button>
        <button className="next" onClick={() => (last ? save({ cooking: null }) : cook({ step: i + 1 }))}>{last ? 'Finish' : 'Next'}<Icon n={last ? 'check' : 'next'} size={30} /></button>
      </nav>

      <dialog ref={help} className="sheet" onClick={e => e.target === help.current && help.current.close()}>
        <div>
          <h2>What’s happening?</h2>
          <dl>{step.wrong?.map(w => <div key={w.sign}><dt>{w.sign}</dt><dd>{w.fix}</dd></div>)}</dl>
          <button className="primary" onClick={() => help.current?.close()}>Back to the step</button>
        </div>
      </dialog>
    </main>
  );
}

function Check({ temp, probe }: { temp: TempKey; probe: string }) {
  const t: { safe: string; best?: string } = temps[temp];
  return (
    <div className="check">
      <dl>
        <div><dt>Safe minimum</dt><dd>{t.safe}</dd></div>
        {t.best && <div><dt>Best eating</dt><dd>{t.best}</dd></div>}
      </dl>
      <p><Icon n="probe" />{probe}</p>
    </div>
  );
}
