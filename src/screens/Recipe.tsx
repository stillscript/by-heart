import { useRef, useState } from 'react';
import type { Choice, Dish, Servings } from '../data/types.ts';
import { dish, dishes } from '../data/dishes.ts';
import { ingredients, nutrients, salts, type IngredientId } from '../data/ingredients.ts';
import { tools, type ToolId } from '../data/kitchen.ts';
import { photos } from '../data/photos.ts';
import { useNow, useReadingPlace } from '../lib/device.ts';
import { back, begin, go } from '../lib/nav.ts';
import { dayName, iso, long, macros, minutes, shortDate, thaw, trouble, upcoming, usual } from '../lib/plan.ts';
import { about, amount, at, fill, servingsOf, shopping, stepsFor } from '../lib/recipe.ts';
import { cook, edit, newId, save, toggle, useSaved, type Planned } from '../lib/store.ts';
import { Days } from '../ui/Days.tsx';
import { DishRow, usePhoto } from '../ui/Dish.tsx';
import { Icon } from '../ui/Icon.tsx';
import { Macros } from '../ui/Macros.tsx';
import { Chips, Pick } from '../ui/Pick.tsx';
import { Sheet } from '../ui/Sheet.tsx';
import { Timers } from '../ui/Timers.tsx';
import { workaround } from '../ui/ToolList.tsx';
import { unplan } from '../ui/Told.tsx';
import { ToolPic } from '../ui/ToolPic.tsx';
import { NAMES } from './Meal.tsx';

const METHOD = { fryer: 'Air fryer', oven: 'Oven', stove: 'Stove', sear: 'Iron or steel pan', nonstick: 'Nonstick pan' };

/** A dish, on its own or as a planned meal. `extra` is the planned meal's id, or "use" to start from what is in the kitchen. */
export function RecipePage({ d, extra }: { d: Dish; extra?: string }) {
  const s = useSaved();
  const { cooked, salt, favorites } = s;
  const cooking = s.cooking?.recipe === d.id ? s.cooking : undefined;
  const plan: Planned | undefined = extra === 'use' ? undefined : s.plan.find(p => p.id === extra) ?? upcoming(s).find(p => p.recipe === d.id);
  const times = cooked.filter(c => c.recipe === d.id);
  const [mine, setMine] = useState<Choice>(() => usual(d, s, extra === 'use' ? s.using : []));
  const [ticked, setTicked] = useState<IngredientId[]>([]);
  const [sheet, setSheet] = useState<'days' | 'missing' | 'worked'>();
  const page = useRef<HTMLElement>(null);
  useReadingPlace(page);
  const now = useNow(60000);

  const c: Choice = { ...(cooking ?? plan ?? mine), short: cooking ? cooking.short : (plan ?? mine).short && times.length > 1 };
  const set = (patch: Partial<Choice>) => (plan ? edit('plan', plan.id, patch) : setMine({ ...mine, ...patch }));
  const n = c.servings;
  const steps = stepsFor(d, c);
  const needs = shopping(d, c);
  const gear = [...new Set(steps.flatMap(x => [x.pan, ...(x.tools ?? [])]))].filter((t): t is ToolId => !!t);
  const min = minutes(d, c);
  const photo = usePhoto(d);
  const per = macros(d, c);
  const note = times.findLast(x => x.note)?.note;
  const remixes = dishes.filter(x => x.from?.recipe === d.id);
  const missing = needs.filter(x => !ticked.includes(x.ing));
  const place = (date: string) => {
    if (plan) edit('plan', plan.id, { date });
    else save({ plan: [...s.plan, { id: newId(), date, recipe: d.id, ...c }] });
    setSheet(undefined);
  };

  const remove = (p: Planned) => {
    const raw = p.frozen ? undefined : p.bought?.find(i => ingredients[i].keep);
    if (raw && !confirm(`You bought ${ingredients[raw].name.split(',')[0].toLowerCase()} for this. Off the plan, nothing will remind you to cook or freeze it. Take the meal off?`)) return;
    unplan(p, d.name);
    go('#/week');
  };
  const problem = cooking ? undefined : trouble(s, d, plan ?? upcoming(s).find(p => p.recipe === d.id));
  const frozen = cooking ? undefined : thaw(s, d, plan);

  return (
    <main className="recipe" ref={page}>
      <section>
        <div className="top">
          <button onClick={() => back('#/week')}><Icon n="back" />Back</button>
          <button className="heart" aria-pressed={favorites.includes(d.id)} onClick={() => save({ favorites: toggle(favorites, d.id) })}><Icon n="heart" />Favorite</button>
        </div>
        {photo && <img src={photo} alt={photos[d.id]?.src === photo ? photos[d.id].alt : `Your photo of ${d.name}`} />}
        <h1>{d.name}</h1>
        {note ? <p className="last"><b>Next time, you wrote:</b> {note}</p> : <p className="lede">{d.line}</p>}
        {problem && <p className="warn" role="alert">{problem}</p>}
        {frozen && <p className="last">{frozen}</p>}
        <button className="open-macros" onClick={() => setSheet('worked')} aria-label="Per serving. How this is worked out"><Macros n={per} note="Per serving, about" /><Icon n="next" /></button>
        {!cooking && (servingsOf(d).length > 1 || d.methods.length > 1) && (
          <div className="choices">
            {servingsOf(d).length > 1 && <Pick label="Servings" value={n} options={servingsOf(d)} onPick={(servings: Servings) => set({ servings })} />}
            {d.methods.length > 1 && <Pick label="Cook in" value={c.method} options={d.methods} show={m => METHOD[m]} onPick={method => set({ method })} />}
          </div>
        )}
        <footer>
          {cooking ? (
            <>
              <Timers timers={cooking.timers} />
              <div className="pair">
                <button className="primary" onClick={() => { cook({ away: false }); go('#/cook'); }}>Keep cooking<small>Step {Math.max(0, steps.findIndex(x => x.id === cooking.step)) + 1} of {steps.length}</small></button>
                <button className="quiet" onClick={() => confirm('Stop this cook? Your place and its timers will be cleared.') && save({ cooking: null })}>Stop</button>
              </div>
            </>
          ) : s.cooking ? (
            <a className="primary" href={`#/dish/${s.cooking.recipe}`}>You are cooking {dish(s.cooking.recipe)?.name}<small>Go back to it</small></a>
          ) : (
            <div className="pair">
              <button className="primary" onClick={() => begin(d, c, plan)}>
                Start cooking<small><span className="wide">{long(min)}. </span>Ready about {about(now + min * 60000)}</small>
              </button>
              <button className="quiet stack" onClick={() => setSheet('days')}><Icon n="week" />{plan ? dayName(plan.date) : 'Plan'}</button>
            </div>
          )}
        </footer>
      </section>
      <article>
        {'make' in d && (
          <>
            <h2>What goes in</h2>
            <p className="note">{d.works}</p>
            {d.slots.map(slot => {
              const on = c.picks?.[slot.id] ?? [slot.options[0].ing];
              const hint = slot.options.find(o => o.ing === on.at(-1))?.note;
              return (
                <div key={slot.id}>
                  <Chips label={slot.max && slot.max > 1 ? `${slot.label}, up to ${slot.max}` : slot.label} max={slot.max ?? 1} value={on} options={slot.options.map(o => o.ing)} show={i => ingredients[i].name.split(',')[0]}
                    onPick={v => v.length && !cooking && set({ picks: { ...c.picks, [slot.id]: v } })} />
                  {hint && <p className="note">{hint}</p>}
                </div>
              );
            })}
          </>
        )}
        <h2>Ingredients</h2>
        <p className="note">{at(d.scaleNote[c.method]!, n)} {d.from ? `Made from your ${dish(d.from.recipe)?.name}.` : d.tag === 'B' ? 'Reheats well.' : 'Best eaten fresh.'}</p>
        <ul className="uses ticks">
          {needs.map(({ ing, g }) => {
            const a = amount(ing, g, salt);
            return (
              <li key={ing}>
                <button role="checkbox" aria-checked={ticked.includes(ing)} onClick={() => setTicked(toggle(ticked, ing))}>
                  <span className="qty">{a.main}</span>
                  <span>{ingredients[ing].name}<small>{[a.also, ingredients[ing].store].filter(Boolean).join(', ')}</small></span>
                  <span className="tickbox">{ticked.includes(ing) && <Icon n="check" />}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {missing.length > 0 && <button className="plain" onClick={() => setSheet('missing')}>Missing something?</button>}
        <a className="plain" href="#/kitchen/data">Spoons are for {salts[salt].name} salt. Change</a>

        {!cooking && !!d.swaps?.length && (
          <>
            <h2>Ways to change it</h2>
            <ul className="swaps">
              {d.swaps.map(w => {
                const on = c.swaps?.[w.out] === w.in;
                const after = macros(d, { ...c, swaps: { ...c.swaps, [w.out]: w.in } });
                return (
                  <li key={w.out + w.in}>
                    <button role="switch" aria-checked={on} onClick={() => set({ swaps: { ...c.swaps, [w.out]: on ? undefined : w.in } })}>
                      <span><b>{ingredients[w.in].name}</b><small>Instead of {ingredients[w.out].name.toLowerCase()}. {w.note}</small><small>{w.lighter && 'Lighter. '}About {Math.round(after.kcal! / 10) * 10} kcal, {Math.round(after.p!)} g protein</small></span><i />
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}

        <h2>When to start</h2>
        <EatAt min={min} />
        {!cooking && times.length > 1 && <Pick label="Steps" value={c.short ? 'Short' : 'Full'} options={['Full', 'Short'] as const} onPick={v => set({ short: v === 'Short' })} />}
        {plan && !cooking && (
          <button className="plain" aria-pressed={!!plan.guest} onClick={() => edit('plan', plan.id, { guest: !plan.guest, ...(d.tag === 'F' && servingsOf(d).length > 1 && { servings: plan.guest ? (n === 4 ? 2 : 1) : n === 1 ? 2 : 4 }) })}>
            {plan.guest ? 'One more person is eating. Undo' : 'One more person is eating'}
          </button>
        )}

        <h2>Tools</h2>
        <ul className="gear">{gear.map(id => <li key={id}><ToolPic id={id} />{tools[id].name}</li>)}</ul>
        {gear.filter(id => workaround(id, s.tools)).map(id => <p key={id} className="note"><b>No {tools[id].name.toLowerCase()}?</b> {workaround(id, s.tools)}</p>)}
        <a className="plain" href="#/kitchen/tools">How to recognize each one, and what you have</a>

        {remixes.length > 0 && <><h2>Leftovers, made new</h2><ul>{remixes.map(x => <DishRow key={x.id} d={x} />)}</ul></>}
        <h2>What you will practice</h2>
        <ul className="plainlist">{d.skills.map(k => <li key={k}>{k}</li>)}</ul>
        <h2>On the plate</h2>
        <ol className="guide">{d.plating.map(p => <li key={p}>{p}</li>)}</ol>
        {d.reheat && <><h2>Later in the week</h2><ol className="guide">{d.reheat.map(p => <li key={p}>{fill(p)}</li>)}</ol>{d.freeze && <p>{d.freeze}</p>}</>}
        {times.length > 0 && <><h2>Your cooks</h2><ul className="plainlist">{times.toReversed().map(x => <li key={x.id}><a href={`#/meal/${x.id}`}>{shortDate(iso(x.at))}{x.note && `: ${x.note}`}</a></li>)}</ul></>}
        {photo && photo === photos[d.id]?.src && <a className="plain" href={photos[d.id].url} target="_blank" rel="noreferrer">Photo from Pexels, until you take your own</a>}
        <details className="more-of"><summary>Sources</summary><ul className="plainlist">{d.sources.map(x => <li key={x.url}><a href={x.url} target="_blank" rel="noreferrer">{x.name}</a></li>)}</ul>{!d.tested && !times.length && <p className="note">Written after comparing search summaries of these recipes, not the full pages. Not cooked yet in this kitchen.</p>}</details>
      </article>

      {sheet === 'days' && <Days title={plan ? 'Move it to' : 'Which day?'} value={plan?.date} onPick={place} onRemove={plan && (() => remove(plan))} onClose={() => setSheet(undefined)} />}
      {sheet === 'missing' && (
        <Sheet title="Not ticked yet" button="Back to the recipe" onClose={() => setSheet(undefined)}>
          <dl>{missing.map(({ ing }) => <div key={ing}><dt>{ingredients[ing].name}</dt><dd>{ingredients[ing].swap ?? 'Nothing stands in for this one. It’s a Food Lion walk.'}</dd></div>)}</dl>
        </Sheet>
      )}
      {sheet === 'worked' && (
        <Sheet title="Per serving" button="Close" onClose={() => setSheet(undefined)}>
          <ul className="plainlist nums">{nutrients.map(k => <li key={k}><span>{NAMES[k]}</span><b>{per[k] === null ? 'Not known' : `${Math.round(per[k])}${k === 'kcal' || k === 'sodium' ? '' : ' g'}`}</b></li>)}</ul>
          <p>Added up from the weight of every ingredient and USDA values. It counts all the oil, butter and skin, and leaves out bones. Real food varies, so treat it as close, not exact.</p>
        </Sheet>
      )}
    </main>
  );
}

/** Works backward from dinner. The minutes already include heating the oven. */
function EatAt({ min }: { min: number }) {
  const [time, setTime] = useState('18:30');
  const start = +new Date(`${iso()}T${time || '18:30'}`) - min * 60000;
  const late = start < Date.now();
  return <label className="field">Eat at <input type="time" value={time} onChange={e => setTime(e.target.value)} /> <span>{late ? 'Start now and eat at' : 'Start at'} <b>{about(late ? Date.now() + min * 60000 : start)}</b>. It takes about {long(min)}, heating up included.</span></label>;
}
