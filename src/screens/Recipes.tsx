import { useRef, useState } from 'react';
import { dish, dishes, isFormula, recipes } from '../data/dishes.ts';
import { ingredients, sections, type IngredientId } from '../data/ingredients.ts';
import type { Dish } from '../data/types.ts';
import { dayName, iso, matches, shortDate, usual } from '../lib/plan.ts';
import { back } from '../lib/nav.ts';
import { useOwnPhoto } from '../lib/photos.ts';
import { stepsFor } from '../lib/recipe.ts';
import { newId, save, useSaved, type Cooked } from '../lib/store.ts';
import { DishRow } from '../ui/Dish.tsx';
import { Icon } from '../ui/Icon.tsx';
import { Chips, Pick } from '../ui/Pick.tsx';

const groups: [string, string, Dish[]][] = [
  ['Cook once, eat for days', 'Four portions that reheat well.', recipes.filter(d => d.tag === 'B')],
  ['Fresh tonight', 'Best straight from the pan.', recipes.filter(d => d.tag === 'F')],
  ['From whatever is here', 'The same order every time, with your own choices.', dishes.filter(isFormula)],
  ['From leftovers', 'A new dinner from portions in the fridge.', dishes.filter(d => d.from)],
];

export function Recipes() {
  const { favorites, cooked } = useSaved();
  const [show, setShow] = useState<'All' | 'Favorites' | 'Cooked'>('All');
  const skills = new Set(cooked.flatMap(c => dish(c.recipe)?.skills ?? []));
  return (
    <main className="page">
      <section>
        <h1>Recipes</h1>
        <a className="go" href="#/use"><Icon n="kitchen" />Cook from what I have<Icon n="next" /></a>
        <Pick quiet label="Show" value={show} options={['All', 'Favorites', 'Cooked'] as const} show={String} onPick={setShow} />
      </section>
      <section>
        {show === 'All' && groups.map(([title, line, list]) => list.length > 0 && <div key={title}><h2>{title}</h2><p className="note">{line}</p><ul>{list.map(d => <DishRow key={d.id} d={d} />)}</ul></div>)}
        {show === 'Favorites' && (favorites.length ? <ul>{favorites.map(id => dish(id)).filter(d => !!d).map(d => <DishRow key={d.id} d={d} />)}</ul> : <p className="empty">No favorites yet. Tap the heart on any recipe and it will be here, one tap from any day.</p>)}
        {show === 'Cooked' && (cooked.length ? (
          <>
            <ul>{cooked.toReversed().map(c => <CookedRow key={c.id} c={c} />)}</ul>
            <h2>What you have practiced</h2>
            <ul className="plainlist">{[...skills].map(k => <li key={k}>{k}</li>)}</ul>
          </>
        ) : <p className="empty">Every meal you cook is kept here with your photo and your note, so it is easy to make again.</p>)}
      </section>
    </main>
  );
}

function CookedRow({ c }: { c: Cooked }) {
  const photo = useOwnPhoto(c.photo ? c.id : undefined);
  const d = dish(c.recipe);
  if (!d) return null;
  return (
    <li className="row">
      <a className="open" href={`#/meal/${c.id}`}>
        <span><b>{d.name}</b><small>{shortDate(iso(c.at))}{c.rating === 'love' && ', loved it'}</small>{c.note && <small className="said">{c.note}</small>}</span>
        {photo && <img src={photo} alt="" />}
      </a>
      <a className="swap" href={`#/dish/${d.id}`} aria-label={`Make ${d.name} again`}>Again</a>
    </li>
  );
}

let told = 0;
/** Shows for a few seconds after a meal lands on a day, with a way back. */
export function Told() {
  const { plan } = useSaved();
  const [gone, setGone] = useState(0);
  const last = plan.at(-1);
  if (!last || !told || told === gone || Date.now() - told > 8000) return null;
  setTimeout(() => setGone(told), 8000 - (Date.now() - told));
  return <p className="told" role="status"><span>{dish(last.recipe)?.name ?? last.text}: {dayName(last.date)}</span><button onClick={() => (save({ plan: plan.slice(0, -1) }), setGone(told))}>Undo</button></p>;
}

/** Puts a meal on a day in one tap. Favorites first, then meals cooked before, then everything. */
export function PickMeal({ date }: { date: string }) {
  const s = useSaved();
  const [text, setText] = useState('');
  const put = (what: { recipe: string } | { text: string }) => {
    const d = 'recipe' in what ? dish(what.recipe) : undefined;
    save({ plan: [...s.plan, { id: newId(), date, ...(d ? usual(d, s) : { servings: 1, method: 'stove' }), ...what }] });
    told = Date.now();
    back('#/week');
  };
  const fav = s.favorites.map(id => dish(id)).filter(d => !!d);
  const made = [...new Set(s.cooked.toReversed().map(c => c.recipe))].map(id => dish(id)).filter((d): d is Dish => !!d && !fav.includes(d));
  const lists: [string, Dish[]][] = [['Favorites', fav], ['Made before', made], ...groups.map(([t, , l]): [string, Dish[]] => [t, l.filter(d => !fav.includes(d) && !made.includes(d))])];
  return (
    <main className="page">
      <section>
        <Top home="#/week" name="Week" />
        <h1>A meal for {dayName(date).replace(/^T/, 't')}</h1>
        <div className="chips">{['Leftovers', 'Eating out'].map(t => <button key={t} onClick={() => put({ text: t })}>{t}</button>)}</div>
        <form className="field" onSubmit={e => (e.preventDefault(), text.trim() && put({ text: text.trim() }))}><input aria-label="Something else" placeholder="Something else" value={text} onChange={e => setText(e.target.value)} enterKeyHint="done" /><button disabled={!text.trim()}>Add</button></form>
      </section>
      <section>{lists.map(([title, list]) => list.length > 0 && <div key={title}><h2>{title}</h2><ul>{list.map(d => <DishRow key={d.id} d={d} onPick={() => put({ recipe: d.id })} />)}</ul></div>)}</section>
    </main>
  );
}

/** The way back, naming where it goes. */
export const Top = ({ home, name, children }: { home: string; name: string; children?: React.ReactNode }) => (
  <div className="top"><button onClick={() => back(home)}><Icon n="back" />{name}</button>{children}</div>
);

/** Only things some dish can use are offered. */
const usable = new Set(dishes.flatMap(d => ('make' in d ? d.slots.flatMap(x => x.options.map(o => o.ing)) : stepsFor(d, { servings: 1 as const, method: d.methods[0] }).flatMap(x => x.uses?.map(u => u.ing) ?? []))));

export function UseUp() {
  const s = useSaved();
  const found = matches(s, recipes);
  const open = matches(s, dishes.filter(isFormula));
  const fridge = s.cooked.filter(c => c.left);
  const news = dishes.filter(d => d.from && fridge.some(c => c.recipe === d.from!.recipe));
  const results = useRef<HTMLElement>(null);
  const count = news.length + Math.min(5, found.length) + open.length;
  const name = (i: IngredientId) => ingredients[i].name.split(',')[0];
  const row = ({ d, used, missing, total }: (typeof found)[number]) => (
    <DishRow key={d.id} d={d} note={<>Uses your {used.map(i => name(i).toLowerCase()).join(', ')}. You have {total - missing.length} of {total} things.</>} />
  );
  return (
    <main className="page">
      <section>
        <Top home="#/recipes" name="Recipes" />
        <h1>What needs using up?</h1>
        <p className="note">Tap what is in the kitchen. Staples come from your pantry list.</p>
        {sections.map(sec => {
          const list = (Object.keys(ingredients) as IngredientId[]).filter(i => ingredients[i].kind === 'fresh' && ingredients[i].section === sec && usable.has(i));
          return list.length > 0 && <Chips key={sec} label={sec} options={list} value={s.using} show={name} onPick={using => save({ using })} />;
        })}
        {s.using.length > 0 && <><button className="plain" onClick={() => save({ using: [] })}>Clear all</button><button className="primary see" onClick={() => results.current?.scrollIntoView()}>See {count} dinners</button></>}
      </section>
      <section ref={results}>
        {!s.using.length && !news.length && <p className="empty">Pick one or two things, and dinners that use them show up here.</p>}
        {news.length > 0 && <><h2>From portions in the fridge</h2><ul>{news.map(d => <DishRow key={d.id} d={d} />)}</ul></>}
        {found.length > 0 && <><h2>Recipes that use them</h2><ul>{found.slice(0, 5).map(row)}</ul></>}
        {open.length > 0 && <><h2>Make it up as you go</h2><p className="note">These bend to whatever you have.</p><ul>{open.map(row)}</ul></>}
      </section>
    </main>
  );
}
