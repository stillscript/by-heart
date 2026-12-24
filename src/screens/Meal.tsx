import { useState } from 'react';
import { dish } from '../data/dishes.ts';
import { nutrients } from '../data/ingredients.ts';
import type { Dish } from '../data/types.ts';
import { eatBy, iso, leftoverNote, onDay, spoiled } from '../lib/plan.ts';
import { keepPhoto, useOwnPhoto } from '../lib/photos.ts';
import { portion, tallyLine } from '../lib/tally.ts';
import { edit, save, toggle, useSaved, type Cooked } from '../lib/store.ts';
import { Remixes } from '../ui/Dish.tsx';
import { Icon } from '../ui/Icon.tsx';
import { Macros } from '../ui/Macros.tsx';
import { Pick } from '../ui/Pick.tsx';
import { Top } from './Recipes.tsx';

const RATING = { love: 'Loved it', good: 'Good', no: 'Not for me' };
export const NAMES: Record<(typeof nutrients)[number], string> = { kcal: 'Calories', p: 'Protein', c: 'Carbs', f: 'Fat', fiber: 'Fiber', sugar: 'Sugar', addedSugar: 'Added sugar', satFat: 'Saturated fat', sodium: 'Sodium, mg' };

/** One meal that was cooked: right after dinner, and any time later from the cookbook. */
export function Meal({ id }: { id: string }) {
  const { cooked, favorites } = useSaved();
  const c = cooked.find(x => x.id === id);
  const d = dish(c?.recipe);
  if (!c || !d) return <main className="page"><section><Top home="#/recipes" name="Recipes" /><p className="empty">This meal is no longer here.</p></section></main>;
  const set = (patch: Partial<Cooked>) => edit('cooked', id, patch);
  const fav = favorites.includes(d.id);
  return (
    <main className="page meal">
      <section>
        <Top home="#/week" name="Week" />
        <h1>{d.name}</h1>
        <p className="note">Cooked {onDay(iso(c.at))}, for {c.servings}.</p>
        <Shot c={c} />
      </section>
      <section>
        <h2>How was it?</h2>
        <Pick quiet label="How was it?" value={c.rating} options={['love', 'good', 'no'] as const} show={r => RATING[r]} onPick={rating => set({ rating })} />
        {c.rating === 'love' && <button className="plain" aria-pressed={fav} onClick={() => save({ favorites: toggle(favorites, d.id) })}>{fav ? 'In your favorites. Take it out' : 'Add it to your favorites'}</button>}
        <label className="field tall">Next time <textarea rows={2} placeholder="Less salt, or start the rice sooner" value={c.note ?? ''} onChange={e => set({ note: e.target.value })} /></label>
        {(d.tag === 'B' || c.servings > 1) && (
          <>
            <h2>What is left</h2>
            <Count label="Portions in the fridge" value={c.left ?? 0} max={spoiled(c) ? c.left ?? 0 : undefined} onPick={left => set({ left })} />
            <Count label="Portions in the freezer" value={c.frozen ?? 0} max={spoiled(c) ? c.frozen ?? 0 : undefined} onPick={frozen => set({ frozen, left: Math.max(0, (c.left ?? 0) - Math.max(0, frozen - (c.frozen ?? 0))) })} />
            {!!c.left && <p className="note">{leftoverNote(c)}{c.left > 2 && iso() < eatBy(c) && ` ${d.freeze ?? 'Freeze what you will not eat by then, today.'}`}</p>}
            {!!c.left && !spoiled(c) && <Remixes of={d.id} />}
          </>
        )}
        <Tally d={d} c={c} set={set} />
        <a className="quiet wide-button" href={`#/dish/${d.id}`}>Make it again</a>
      </section>
    </main>
  );
}

function Shot({ c }: { c: Cooked }) {
  const [version, setVersion] = useState(0);
  const [bad, setBad] = useState('');
  const url = useOwnPhoto(c.id, version);
  const take = async (f?: File) => {
    if (!f) return;
    try {
      await keepPhoto(c.id, f);
      edit('cooked', c.id, { photo: true });
      setVersion(v => v + 1);
      setBad('');
    } catch {
      setBad('That photo could not be saved. Try another one.');
    }
  };
  return (
    <>
      {url && <img className="shot" src={url} alt="Your photo of this meal" />}
      <label className={url ? 'plain' : 'photo'}>{!url && <Icon n="camera" size={32} />}{url ? 'Change the photo' : 'Add a photo of your plate'}<input type="file" accept="image/*" className="unseen" onChange={e => { void take(e.target.files?.[0]); e.target.value = ''; }} /></label>
      {bad && <p role="alert">{bad}</p>}
    </>
  );
}

const Count = ({ label, value, onPick, min = 0, max = Infinity }: { label: string; value: number; onPick: (n: number) => void; min?: number; max?: number }) => (
  <div className="count" role="group" aria-label={label}><span>{label}</span><button data-repeat disabled={value <= min} aria-label="One fewer" onClick={() => onPick(value - 1)}>−</button><b role="status">{value}</b><button data-repeat disabled={value >= max} aria-label="One more" onClick={() => onPick(value + 1)}>+</button></div>
);

/** Numbers for the food log: shown, correctable, then copied as one line. */
function Tally({ d, c, set }: { d: Dish; c: Cooked; set: (patch: Partial<Cooked>) => void }) {
  const { pots } = useSaved();
  const [pot, setPot] = useState<number>();
  const [gross, setGross] = useState('');
  const [name, setName] = useState('');
  const [said, setSaid] = useState('');
  const x = portion(d, c);
  const weigh = (g: string, empty = pot ?? 0) => {
    setGross(g);
    set({ weight: Number(g) > empty ? Number(g) - empty : undefined });
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tallyLine(d, c));
      setSaid('Copied. Open Tally and tap Paste cooked meal.');
    } catch {
      setSaid('The phone did not allow copying. Tap the button once more.');
    }
  };
  return (
    <>
      <h2>For Tally</h2>
      <Macros exact n={x.per} note={`One portion, about ${x.portionG} g${x.estimate ? ', an estimate' : ''}`} />
      <details className="more-of">
        <summary>Weigh it, or correct a number</summary>
        <Count label="Portions it made" min={1} value={x.portions} onPick={portions => set({ portions })} />
        <p className="note">Put the pot of finished food on the scale, without bones, and enter what it says. Skip this and the weight stays an estimate.</p>
        <label className="field">Weight, in grams <input inputMode="numeric" value={gross || (c.weight ?? '')} onChange={e => weigh(e.target.value.replace(/\D/g, ''))} /></label>
        <fieldset className="chips">
          <legend>Take off the pot</legend>
          {pots.map(p => <button key={p.name} aria-pressed={pot === p.g} onClick={() => { const g = pot === p.g ? undefined : p.g; setPot(g); weigh(gross, g ?? 0); }}>{p.name}, {p.g} g</button>)}
        </fieldset>
        <form className="field" onSubmit={e => { e.preventDefault(); const [, n, g] = name.match(/^(.*?)[,\s]+(\d+)\s*g?$/) ?? []; if (g) { save({ pots: [...pots.filter(p => p.name !== n), { name: n, g: Number(g) }] }); setName(''); } }}>
          <label>New pot and its empty weight <input placeholder="Speckled pot, 1850" value={name} onChange={e => setName(e.target.value)} /></label><button disabled={!/\D[,\s]+\d+\s*g?$/.test(name)}>Save</button>
        </form>
        <div className="numbers">{nutrients.map(k => <label key={k} className="field">{NAMES[k]} <input key={String(x.per[k])} inputMode="decimal" placeholder="Not known" defaultValue={x.per[k] ?? ''} onBlur={e => { const v = e.target.value.trim(); if (v !== String(x.per[k] ?? '') && (v === '' || Number(v) >= 0)) set({ fix: { ...c.fix, [k]: v === '' ? null : Number(v) } }); }} /></label>)}</div>
        {c.fix && <button className="plain" onClick={() => set({ fix: undefined })}>Undo my corrections</button>}
      </details>
      <button className="primary" onClick={copy}>Send to Tally<small>Copies one line to paste there</small></button>
      <p role="status" className="note">{said}</p>
    </>
  );
}
