import { useEffect, useState } from 'react';
import { dish, dishes } from '../data/dishes.ts';
import { between, dayName, eatBy, facts, iso, missed, plus, reminders, shortDate, suggest, toBuy, upcoming, usual } from '../lib/plan.ts';
import { go } from '../lib/nav.ts';
import { edit, newId, save, saved, useSaved, type Planned } from '../lib/store.ts';
import { begin } from '../lib/begin.ts';
import { DishRow, usePhoto } from '../ui/Dish.tsx';
import { Icon } from '../ui/Icon.tsx';

const things = (n: number) => `${n} ${n === 1 ? 'thing' : 'things'}`;

export function Week() {
  const s = useSaved();
  const today = iso();
  const coming = upcoming(s);
  const next = coming.find(p => p.recipe && p.date) ?? coming.find(p => p.recipe);
  const buy = toBuy(s).length;
  const fridge = s.cooked.filter(c => c.left && between(iso(c.at), today) < 7).toSorted((a, b) => eatBy(a).localeCompare(eatBy(b)));
  const frozen = s.cooked.filter(c => c.frozen);
  const again = [...new Set([...s.favorites, ...s.cooked.toReversed().map(c => c.recipe)])].filter(id => dish(id) && !coming.some(p => p.recipe === id)).slice(0, 3);
  const jobs = reminders(s);
  useEffect(() => { if (saved().plan.some(p => p.date && p.date < today)) save({ plan: missed(saved().plan) }); }, [today]);
  const stale = s.cooked.length > 0 && Date.now() - (s.backup ?? s.cooked[0].at) > 30 * 864e5;

  return (
    <main className="page week">
      <section>
        <h1>This week</h1>
        {next ? <Next p={next} /> : <Ideas />}
        {jobs.length > 0 && <ul className="jobs" aria-label="To do today">{jobs.map(j => <li key={j}>{j}</li>)}</ul>}
        {buy > 0 && !(next && toBuy(s, next).length) && <a className="go" href="#/shop"><Icon n="shop" />Shop for {things(buy)}<Icon n="next" /></a>}
      </section>
      <section>
        {(fridge.length > 0 || frozen.length > 0) && (
          <>
            <h2>Ready to eat</h2>
            <ul>
              {fridge.map(c => {
                const by = eatBy(c);
                const past = between(iso(c.since ?? c.at), today) > 4;
                return (
                  <li key={c.id} className="box">
                    <p><a href={`#/meal/${c.id}`}><b>{dish(c.recipe)?.name}</b></a><small>{c.left} {c.left === 1 ? 'portion' : 'portions'} in the fridge. {past ? 'Past 4 days, so throw it out.' : by <= today ? 'Eat it today.' : `Eat by ${dayName(by).toLowerCase() === 'tomorrow' ? 'tomorrow' : dayName(by)}.`}</small></p>
                    <div className="acts">
                      {past ? <button onClick={() => edit('cooked', c.id, { left: 0 })}>Thrown out</button> : (
                        <>
                          <button onClick={() => edit('cooked', c.id, { left: c.left! - 1 })}>Ate one</button>
                          {!c.since && <button onClick={() => edit('cooked', c.id, { left: c.left! - 1, frozen: (c.frozen ?? 0) + 1 })}>Froze one</button>}
                          {dishes.some(d => d.from?.recipe === c.recipe) && <a href={`#/dish/${c.recipe}/new`}>Make it new</a>}
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
              {frozen.map(c => (
                <li key={`f${c.id}`} className="box">
                  <p><b>{dish(c.recipe)?.name}</b><small>{c.frozen} in the freezer since {shortDate(iso(c.at))}. Thaw it in the fridge overnight.</small></p>
                  <div className="acts"><button onClick={() => edit('cooked', c.id, { frozen: c.frozen! - 1 })}>Ate one</button></div>
                </li>
              ))}
            </ul>
          </>
        )}
        <h2>The days ahead</h2>
        <ul className="ahead-days">
          {Array.from({ length: 7 }, (_, i) => plus(today, i)).map(date => <Day key={date} date={date} />)}
          {coming.filter(p => !p.date || p.date > plus(today, 6)).map(p => <li key={p.id}><b>{dayName(p.date)}</b><div><Meal p={p} /></div></li>)}
        </ul>
        {again.length > 0 && <><h2>Make it again</h2><ul>{again.map(id => <Again key={id} id={id} />)}</ul></>}
        {stale && <a className="go" href="#/kitchen/data">Save a backup of your notes and photos<Icon n="next" /></a>}
      </section>
    </main>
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
  return (
    <div className={photo ? 'cover has-photo' : 'cover'}>
      <a href={`#/dish/${d.id}/${p.id}`}>
        {photo && <img src={photo} alt="" />}
        <span>{now ? 'Today' : dayName(p.date)}</span>
        <strong>{d.name}</strong>
        <small>{photo ? facts(d, p) : d.line}</small>
        {!photo && <small>{facts(d, p)}</small>}
      </a>
      {note && <p className="note"><b>Last time you wrote:</b> {note}</p>}
      {now && buy === 0 ? <button className="primary" onClick={() => begin(d, p, p)}>Start cooking</button>
        : buy > 0 ? <a className="primary" href="#/shop">Shop for {things(toBuy(s).length)}<small>{buy} for this meal</small></a>
        : <a className="quiet" href={`#/dish/${d.id}/${p.id}`}>You have everything. Look it over</a>}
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
  return <p>{p.text}<button className="plain" aria-label={`Take ${p.text} off the plan`} onClick={() => save({ plan: saved().plan.filter(x => x.id !== p.id) })}>Remove</button></p>;
}

function Again({ id }: { id: string }) {
  const s = useSaved();
  const times = s.cooked.filter(c => c.recipe === id);
  const last = times.at(-1);
  return <DishRow d={dish(id)!} note={last ? `Cooked ${times.length === 1 ? 'once' : `${times.length} times`}, last on ${shortDate(iso(last.at))}` : 'A favorite'} />;
}

/** An empty week. Three ideas, each swappable, all planned with one tap. */
function Ideas() {
  const s = useSaved();
  const [skip, setSkip] = useState<string[]>([]);
  const ideas = suggest(s, skip);
  const planAll = () => save({ plan: [...s.plan, ...ideas.map(({ dish: d, date }) => ({ id: newId(), date, recipe: d.id, ...usual(d, s) }))] });
  return (
    <div className="ideas">
      <p className="lede">Nothing planned yet. Three meals would cover you, and you can change any of them.</p>
      <ul>
        {ideas.map(({ dish: d, date, why }) => (
          <DishRow key={d.id} d={d} note={<><b>{dayName(date)}.</b> {why}</>}>
            <button className="swap" onClick={() => setSkip([...skip.filter(x => x !== d.id), d.id])} aria-label={`Swap ${d.name} for another dish`}>Swap</button>
          </DishRow>
        ))}
      </ul>
      <button className="primary" onClick={planAll}>Plan these {ideas.length}</button>
      <button className="quiet wide-button" onClick={() => go('#/use')}>Cook from what I have</button>
    </div>
  );
}
