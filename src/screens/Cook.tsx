import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Dish, Step } from '../data/types.ts';
import { ingredients } from '../data/ingredients.ts';
import { tools } from '../data/kitchen.ts';
import { temps, type Temp, type TempKey } from '../data/temps.ts';
import { about, amount, at, fill, heatOf, minutesToPlate, stepsFor, token } from '../lib/recipe.ts';
import { useWakeLock } from '../lib/device.ts';
import { back, go as visit } from '../lib/nav.ts';
import { leftovers } from '../lib/plan.ts';
import { cook, finish, save, saved, useSaved, type Cooking, type RunningTimer } from '../lib/store.ts';
import { Icon } from '../ui/Icon.tsx';
import { Sheet } from '../ui/Sheet.tsx';
import { Station } from '../ui/Station.tsx';
import { Timers } from '../ui/Timers.tsx';
import { ToolPic } from '../ui/ToolPic.tsx';
import { Temps } from './Kitchen.tsx';

export function Cook({ recipe, cooking }: { recipe: Dish; cooking: Cooking }) {
  const { servings: n, timers, counter } = cooking;
  const steps = stepsFor(recipe, cooking);
  const i = Math.max(0, steps.findIndex(s => s.id === cooking.step));
  const step = steps[i];
  const heat = step.heat && at(step.heat, n);
  const { salt, timerNoticeSeen } = useSaved();
  const awake = useWakeLock();
  const page = useSamePlace(step.id);
  const timerNames = new Set(steps.flatMap(s => s.timers?.map(t => t.name) ?? []));
  const [sheet, setSheet] = useState<'help' | 'notice'>();
  const next = steps[i + 1];
  const plates = minutesToPlate(steps, i, n);
  const dinner = plates > 0 && about(Math.max(Date.now(), cooking.at + plates * 60000, ...timers.map(t => t.end)));
  const names = (s: Step, t: RunningTimer) => at(s.text, n).includes(`${t.name} timer`);

  const plain = !step.uses && !step.check && !heat && step.kind !== 'plate' && step.tools;

  // A step's timers all begin at the same moment, so one tap starts them together.
  const waiting = step.timers?.filter(t => !timers.some(x => x.id === t.id)) ?? [];
  const start = () => {
    if (!waiting.length) return;
    cook({ timers: [...timers.filter(t => !names(step, t)), ...waiting.map(t => ({ id: t.id, name: t.name, end: Date.now() + at(t.min, n) * 60000, heat: heatOf(heat) }))] });
    if (!timerNoticeSeen) setSheet('notice');
  };
  // Any other time in a step starts a small timer of its own.
  const time = (min: number) => {
    cook({ timers: [...timers, { id: `${step.id} ${min}`, name: `${step.part}, ${min} min`, end: Date.now() + min * 60000, heat: heatOf(heat) }] });
    if (!timerNoticeSeen) setSheet('notice');
  };
  // Moving on from a step that a finished timer called for means it was dealt with.
  const go = (to: number) => {
    cook({ step: steps[to].id, at: Date.now(), timers: timers.filter(t => !(to > i && t.end <= Date.now() && (names(step, t) || t.id.startsWith(`${step.id} `)))) });
  };
  const goTo = (t: RunningTimer) => {
    const to = steps.findIndex(s => names(s, t));
    return to < 0 || to === i ? undefined : () => cook({ step: steps[to].id, at: Date.now() });
  };

  const line = (s: Step, text: string, live: boolean): ReactNode[] => text.split(/(\{\w+:\w+\}[.,]?|(?<!every |within )\b\d+(?: to \d+)?(?: more)? minutes?\b[.,]?|\b[A-Z][a-z ]+(?= timer\b))/).map((bit, k) => {
    const [, plain, min, end] = bit.match(/^((\d+)[^.,]* minutes?)([.,]?)$/) ?? [];
    if (min) return live && !timers.some(t => t.id === `${step.id} ${min}`) ? <span key={k} className="hold"><button className="time" onClick={() => time(Number(min))}>{plain}</button>{end}</span> : bit;
    const [, kind, id, stop] = bit.match(/^\{(\w+):(\w+)\}([.,]?)$/) ?? [];
    if (timerNames.has(bit)) return <b key={k}>{bit}</b>;
    if (kind && kind !== 'timer') return <b key={k}>{token(kind, id, cooking.started)}{stop}</b>;
    const t = kind && s.timers?.find(x => x.id === id);
    if (!t) return bit;
    const words = `${at(t.min, n)} minutes`;
    return live && waiting.includes(t) ? <span key={k} className="hold"><button className="time" onClick={start}>{words}</button>{stop}</span> : words + stop;
  });
  // Each action gets its own line, so the eye can come back to the right one.
  const words = (s: Step, live = true) => at(s.text, n).split('\n').map(text => <span key={text} className="line">{line(s, text, live)} </span>);

  const begin = waiting.length > 0 && (
    <button className="start" onClick={start}>
      <Icon n="clock" size={28} />
      <span>{waiting.length > 1 ? 'Start both timers' : 'Start timer'}<small>{waiting.map(t => `${t.name} ${at(t.min, n)} min`).join(', ')}</small></span>
    </button>
  );

  return (
    <main className={['cook', counter && 'counter', step.raw && 'raw', step.kind === 'eat' && 'eat'].filter(Boolean).join(' ')}>
      <header className="cook-bar">
        <button className="round" aria-label="Back to the recipe. Your place and timers are kept" onClick={() => { cook({ away: true }); back(`#/dish/${recipe.id}`); }}><Icon n="close" /></button>
        <div className="progress">
          <p><span>{i + 1} <i>of {steps.length}</i></span> <i>{!awake ? 'Screen may lock' : dinner && `Eat about ${dinner}`}</i></p>
          <div className="track" aria-hidden="true"><div style={{ transform: `scaleX(${(i + 1) / steps.length})` }} /></div>
        </div>
        <button className="round stand" aria-pressed={!!counter} aria-label="Counter mode" onClick={() => cook({ counter: !counter })}><Icon n="stand" /></button>
      </header>

      <div className="cook-page" key={step.id} ref={page}>
        <section className="say">
          {step.kind === 'eat' && <p className="dish">{recipe.name}</p>}
          <p className="part"><b>{step.part}</b> {step.hands === 'on' ? 'Hands-on' : 'Hands-off'}{step.pan && `, ${tools[step.pan].name.toLowerCase()}`}</p>
          <h1>{words(step)}</h1>
          {step.cue && <p className="cue"><Icon n="eye" size={28} /><span>{step.cue}</span></p>}
          {step.why && <details className="why"><summary>Why</summary><p>{step.why}</p></details>}
        </section>
        <section className="bench">
          {step.check && <Check {...step.check} />}
          {heat && <Station heat={heat} />}
          {step.uses && (
            <ul className="uses">
              {step.uses.map(u => {
                const a = amount(u.ing, at(u.g, n), salt);
                return (
                  <li key={u.ing}>
                    <span className="qty">{a.main}</span>
                    <span>{ingredients[u.ing].name}<small>{[a.also, u.cut].filter(Boolean).join(', ')}</small></span>
                  </li>
                );
              })}
            </ul>
          )}
          {step.kind === 'plate' && <ol className="guide">{recipe.plating.map(p => <li key={p}>{p}</li>)}</ol>}
          {plain && <ul className="gear">{step.tools?.map(id => <li key={id}><ToolPic id={id} />{tools[id].name}</li>)}</ul>}
          {next && step.kind !== 'plate' && step.kind !== 'eat' && <p className="ahead"><b>After this</b> {words(next, false)}</p>}
        </section>
        <span className="more" aria-hidden="true">More<Icon n="next" size={18} /></span>
      </div>

      <Timers timers={timers} goTo={goTo}>{begin}</Timers>

      <nav className="cook-nav">
        <button className="prev" disabled={i === 0} aria-label="Back" onClick={() => go(i - 1)}><Icon n="back" size={30} /></button>
        <button className="oops" onClick={() => setSheet('help')}>Something’s wrong</button>
        <button className="next" onClick={() => (next ? go(i + 1) : visit(`#/meal/${finish(recipe.tag, recipe.from && { ...leftovers(saved(), recipe.from.recipe), portions: at(recipe.from.portions, n) })}`, true))}>{!next ? 'Finish' : next.kind === 'eat' ? 'Eat' : 'Next'}<Icon n={next ? 'next' : 'check'} size={30} /></button>
      </nav>

      <p className="unseen" role="status" key="said">{`Step ${i + 1}. ${fill(at(step.text, n).replace(/\{timer:(\w+)\}/g, (_, id) => `${at(step.timers!.find(t => t.id === id)!.min, n)} minutes`), cooking.started)}`}</p>

      {sheet === 'help' && (
        <Sheet title="What’s happening?" button="Back to the step" onClose={() => setSheet(undefined)}>
          <dl>{step.wrong?.map(w => <div key={w.sign}><dt>{w.sign}</dt><dd>{fill(w.fix, cooking.started)}</dd></div>)}</dl>
          <details className="more-of"><summary>Every safe temperature</summary><Temps /></details>
        </Sheet>
      )}
      {sheet === 'notice' && (
        <Sheet title="Keep By Heart open" button="Got it" onClose={() => (save({ timerNoticeSeen: true }), setSheet(undefined))}>
          <p>A web app can’t ring once the phone is locked or you switch to another app. The screen stays on while you cook, so leave it on the counter with the sound up.</p>
          <p>If you do leave, the timers stay correct, and anything that finished will be waiting here.</p>
        </Sheet>
      )}
    </main>
  );
}

/** Keeps how far the step is scrolled through folding, which rebuilds the layout, and through a reload. */
function useSamePlace(step: string) {
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = page.current!;
    const mounted = new AbortController();
    const key = 'byheart.scroll';
    const [was, top] = (sessionStorage.getItem(key) ?? '').split(':');
    let y = was === step ? Number(top) : 0;
    const restore = () => (el.scrollTop = y);
    const note = () => {
      if (!el.clientHeight || el.scrollHeight <= el.clientHeight) return;
      y = el.scrollTop;
      sessionStorage.setItem(key, `${step}:${y}`);
    };
    const settle = () => requestAnimationFrame(restore);
    restore();
    el.addEventListener('scroll', note, { signal: mounted.signal });
    addEventListener('resize', settle, { signal: mounted.signal });
    return () => mounted.abort();
  }, [step]);
  return page;
}

function Check({ temp, probe }: { temp: TempKey; probe: string }) {
  const t: Temp = temps[temp];
  return (
    <div className="check">
      <dl>
        <div><dt>Safe minimum</dt><dd>{t.safe}</dd></div>
        {t.best && <div><dt>Best eating</dt><dd>{t.best}</dd></div>}
        {t.lower && <div className="lower"><dt>Preference, lower</dt><dd>{t.lower}</dd></div>}
      </dl>
      <p><Icon n="probe" />{probe}</p>
    </div>
  );
}
