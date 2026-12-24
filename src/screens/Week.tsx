import { useState } from 'react';
import type { Dish } from '../data/types.ts';
import { dish } from '../data/dishes.ts';
import { between, dayName, eatBy, facts, iso, leftoverNote, plus, reminders, shortDate, spoiled, suggest, toBuy, trouble, upcoming, usual, type Job } from '../lib/plan.ts';
import { begin, go } from '../lib/nav.ts';
import { newId, save, useSaved, type Planned } from '../lib/store.ts';
import { DishRow, Remixes, usePhoto } from '../ui/Dish.tsx';
import { Icon } from '../ui/Icon.tsx';
import { change, unplan } from '../ui/Told.tsx';
import { putAway } from './Shop.tsx';

const things = (n: number) => `${n} ${n === 1 ? 'thing' : 'things'}`;

export function Week() {
  const s = useSaved();
  const today = iso();
  const coming = upcoming(s);
  const next = coming.find(p => p.recipe && p.date) ?? coming.find(p => p.recipe);
  const buy = toBuy(s).length;
  const tonight = coming.some(p => p.date === today);
  // Leftovers on their last day come before anything else.
  const leftoversFirst = !tonight || s.cooked.some(c => c.left && !spoiled(c, today) && eatBy(c) <= today);
  const eaten = s.cooked.some(c => iso(c.at) === today);
  const again = [...new Set([...s.favorites, ...s.cooked.toReversed().map(c => c.recipe)])].filter(id => dish(id) && !coming.some(p => p.recipe === id)).slice(0, 3);
  const history = (id: string) => {
    const times = s.cooked.filter(c => c.recipe === id);
    return times.length ? `Cooked ${times.length === 1 ? 'once' : `${times.length} times`}, last on ${shortDate(iso(times.at(-1)!.at))}` : 'A favorite';
  };
  const jobs = reminders(s);
  const stale = s.cooked.length > 0 && Date.now() - (s.backup ?? s.cooked[0].at) > 30 * 864e5;

  return (
    <main className="page week">
      <section>
        <h1>This week</h1>
        {leftoversFirst && <Ready />}
        {next ? <Next p={next} /> : <Ideas />}
        {jobs.length > 0 && <ul className="jobs" aria-label="To do today">{jobs.map(j => <Todo key={j.text} {...j} />)}</ul>}
        {s.cart.length > 0 && <button className="go" onClick={() => putAway()}><Icon n="check" />Done shopping? Put {things(s.cart.length)} away<Icon n="next" /></button>}
        {next && !tonight && !eaten && <a className="go" href="#/use"><Icon n="kitchen" />Tonight, from what I have<Icon n="next" /></a>}
        {buy > 0 && !(next && toBuy(s, next).length) && <a className="go" href="#/shop"><Icon n="shop" />Shop for {things(buy)}<Icon n="next" /></a>}
      </section>
      <section>
        {!leftoversFirst && <Ready />}
        <h2>The days ahead</h2>
        <ul className="ahead-days">
          {Array.from({ length: 7 }, (_, i) => plus(today, i)).map(date => <Day key={date} date={date} />)}
          {coming.filter(p => !p.date || p.date > plus(today, 6)).map(p => <li key={p.id}><b>{dayName(p.date)}</b><div><Meal p={p} /></div></li>)}
        </ul>
        {again.length > 0 && <><h2>Make it again</h2><ul>{again.map(id => <DishRow key={id} d={dish(id)!} note={history(id)} />)}</ul></>}
        {stale && <a className="go" href="#/kitchen/data">Save a backup of your notes and photos<Icon n="next" /></a>}
      </section>
    </main>
  );
}

function Todo({ text, raw, old }: Job) {
  return (
    <li>
      {text}
      {raw && (
        <div className="acts">
          <button onClick={() => change('plan', raw.plan, { frozen: true }, 'In the freezer')}>It is in the freezer</button>
          {old && <button onClick={() => change('plan', raw.plan, { bought: raw.plan.bought?.filter(i => i !== raw.ing) }, 'Thrown out')}>Thrown out</button>}
        </div>
      )}
    </li>
  );
}

/** Portions already cooked. They come first on a night with nothing planned. */
function Ready() {
  const s = useSaved();
  const today = iso();
  const fridge = s.cooked.filter(c => c.left && between(iso(c.at), today) < 21).toSorted((a, b) => eatBy(a).localeCompare(eatBy(b)));
  const frozen = s.cooked.filter(c => c.frozen);
  if (!fridge.length && !frozen.length) return null;
  return (
    <>
      <h2>Ready to eat</h2>
      <ul>
        {fridge.map(c => {
          const past = spoiled(c);
          return (
            <li key={c.id} className="box">
              <p><a href={`#/meal/${c.id}`}><b>{dish(c.recipe)?.name}</b></a><small>{c.left} {c.left === 1 ? 'portion' : 'portions'} in the fridge. {leftoverNote(c)}</small></p>
              <div className="acts">
                {past ? <button onClick={() => change('cooked', c, { left: 0 }, 'Thrown out')}>Thrown out</button> : (
                  <>
                    <button onClick={() => change('cooked', c, { left: c.left! - 1 }, 'Ate one')}>Ate one</button>
                    {!c.since && <button onClick={() => change('cooked', c, { left: c.left! - 1, frozen: (c.frozen ?? 0) + 1 }, 'Froze one')}>Froze one</button>}
                  </>
                )}
              </div>
              {!past && !c.since && <Remixes of={c.recipe} />}
            </li>
          );
        })}
        {frozen.map(c => (
          <li key={`f${c.id}`} className="box">
            <p><b>{dish(c.recipe)?.name}</b><small>{c.frozen} in the freezer since {shortDate(iso(c.at))}. Thaw it in the fridge overnight.</small></p>
            <div className="acts"><button onClick={() => change('cooked', c, { frozen: c.frozen! - 1 }, 'Ate one')}>Ate one</button></div>
          </li>
        ))}
      </ul>
    </>
  );
}

/** The next meal, large, with everything needed to look forward to it. */
function Next({ p }: { p: Planned }) {
  const s = useSaved();
  const d = dish(p.recipe)!;
  const photo = usePhoto(d);
  const note = s.cooked.findLast(c => c.recipe === d.id && c.note)?.note;
  const buy = toBuy(s, p).length;
  const now = p.date === iso();
  const problem = trouble(s, d, p);
  return (
    <div className={photo ? 'cover has-photo' : 'cover'}>
      <a href={`#/dish/${d.id}/${p.id}`}>
        {photo && <img src={photo} alt="" />}
        <span>{now ? 'Today' : dayName(p.date)}</span>
        <strong>{d.name}</strong>
        {!photo && <small>{d.line}</small>}
        <small>{facts(d, p)}</small>
      </a>
      {note && <p className="note"><b>Last time you wrote:</b> {note}</p>}
      {problem && <p className="warn">{problem}</p>}
      {now && buy === 0 && !problem ? <button className="primary" onClick={() => begin(d, p, p)}>Start cooking</button>
        : buy > 0 && !(problem && d.from) ? <a className="primary" href="#/shop">Shop for {things(toBuy(s).length)}<small>{buy} for this meal</small></a>
        : <a className="quiet" href={`#/dish/${d.id}/${p.id}`}>{problem ? 'Look at the plan' : 'You have everything. Look it over'}</a>}
    </div>
  );
}

function Day({ date }: { date: string }) {
  const s = useSaved();
  const meals = s.plan.filter(p => p.date === date);
  const done = s.cooked.filter(c => iso(c.at) === date);
  const name = dayName(date);
  return (
    <li>
      <b>{name}</b>
      <div>
        {done.map(c => <a key={c.id} className="done" href={`#/meal/${c.id}`}>{dish(c.recipe)?.name}<small>Cooked</small></a>)}
        {meals.map(p => <Meal key={p.id} p={p} />)}
        <a className={meals.length ? 'add also' : 'add'} href={`#/pick/${date}`} aria-label={meals.length ? `Add a meal for ${name}` : `Choose a meal for ${name}`}>{meals.length ? 'Add' : 'Choose a meal'}</a>
      </div>
    </li>
  );
}

function Meal({ p }: { p: Planned }) {
  const d = dish(p.recipe);
  if (d) return <a href={`#/dish/${d.id}/${p.id}`}>{d.name}<small>{facts(d, p)}</small></a>;
  return <p>{p.text}<button className="plain" aria-label={`Take ${p.text} off the plan`} onClick={() => unplan(p, p.text!)}>Remove</button></p>;
}

/** An empty week. Three ideas, each swappable, all planned with one tap. */
function Ideas() {
  const s = useSaved();
  const [skip, setSkip] = useState<string[]>([]);
  const [kept, setKept] = useState<(Dish | undefined)[]>([]);
  const ideas = suggest(s, skip, kept);
  const swap = (id: string) => {
    setSkip([...skip.filter(x => x !== id), id]);
    setKept(ideas.map(x => (x.dish.id === id ? undefined : x.dish)));
  };
  const planAll = () => {
    save({ plan: [...s.plan, ...ideas.map(({ dish: d, date }) => ({ id: newId(), date, recipe: d.id, ...usual(d, s) }))] });
    scrollTo(0, 0);
  };
  return (
    <div className="ideas">
      <p className="lede">Nothing planned yet. Three meals would cover you, and you can change any of them.</p>
      <ul>
        {ideas.toSorted((a, b) => a.date.localeCompare(b.date)).map(({ dish: d, date, why }) => (
          <DishRow key={d.id} d={d} note={<><b>{dayName(date)}.</b> {why}</>}>
            <button className="swap" onClick={() => swap(d.id)} aria-label={`Swap ${d.name} for another dish`}>Swap</button>
          </DishRow>
        ))}
      </ul>
      <button className="primary" onClick={planAll}>Plan these {ideas.length}</button>
      <button className="quiet wide-button" onClick={() => go('#/use')}>Cook from what I have</button>
    </div>
  );
}
