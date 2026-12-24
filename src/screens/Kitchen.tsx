import { useRef, useState } from 'react';
import { dishes } from '../data/dishes.ts';
import { ingredients, salts, sections, type IngredientId, type Salt } from '../data/ingredients.ts';
import { tools, type ToolId } from '../data/kitchen.ts';
import { photos } from '../data/photos.ts';
import { temps, type Temp } from '../data/temps.ts';
import { installed, useKept } from '../lib/device.ts';
import { iso, shortDate } from '../lib/plan.ts';
import { backup, restore } from '../lib/photos.ts';
import { save, useSaved, type Stock } from '../lib/store.ts';
import { Pick } from '../ui/Pick.tsx';
import { ToolList } from '../ui/ToolList.tsx';

const tabs = { pantry: 'Pantry', tools: 'Tools', temps: 'Temperatures', data: 'Settings' };

export function Kitchen({ tab = 'pantry' }: { tab?: string }) {
  return (
    <main className="page kitchen">
      <section>
        <h1>Kitchen</h1>
        <nav className="pick" aria-label="Kitchen">{Object.entries(tabs).map(([id, name]) => <a key={id} href={`#/kitchen/${id}`} aria-current={id === tab ? 'page' : undefined} onClick={e => (e.preventDefault(), location.replace(`#/kitchen/${id}`))}>{name}</a>)}</nav>
      </section>
      <section>{tab === 'tools' ? <Tools /> : tab === 'temps' ? <Temps /> : tab === 'data' ? <Settings /> : <Pantry />}</section>
    </main>
  );
}

/** The flavor shelf, bought a few at a time. Everything else in the pantry follows by section. */
const flavor: IngredientId[] = ['kosherSalt', 'oliveOil', 'neutralOil', 'blackPepper', 'dijon', 'soySauce', 'parmesan', 'sherryVinegar', 'stock', 'smokedPaprika', 'cumin', 'chiliCrisp', 'flakySalt'];
const LABEL: Record<Stock, string> = { have: 'Have', low: 'Low', out: 'Out' };

function Pantry() {
  const { pantry } = useSaved();
  const rest = (Object.keys(ingredients) as IngredientId[]).filter(i => ingredients[i].kind === 'staple' && !flavor.includes(i));
  const rows = (ids: IngredientId[]) => (
    <ul className="stock">
      {ids.map(i => <li key={i}><b>{ingredients[i].name}</b><Pick quiet label={ingredients[i].name} value={pantry[i]} options={['have', 'low', 'out'] as const} show={v => LABEL[v]} onPick={v => save({ pantry: { ...pantry, [i]: v } })} /></li>)}
    </ul>
  );
  return (
    <>
      <p className="note">Only things that keep. What you have stays off the shopping list. Finishing a shop fills this in for you.</p>
      <h2>Your flavor shelf</h2>
      <p className="note">These do the most for your cooking. Buy one or two each time you shop.</p>
      {rows(flavor)}
      {sections.map(sec => { const ids = rest.filter(i => ingredients[i].section === sec); return ids.length > 0 && <div key={sec}><h2>{sec}</h2>{rows(ids)}</div>; })}
    </>
  );
}

/** What each missing pan would open up, most useful first. */
const buys: { ids: ToolId[]; name: string; does: string }[] = [
  { ids: ['castIron', 'stainless'], name: 'A 12-inch cast iron or stainless skillet', does: 'A deep brown crust on steak, chicken and scallops, and sauces made from what sticks to the pan.' },
  { ids: ['sheet', 'rack'], name: 'A rimmed baking sheet with a wire rack', does: 'Roasting for four in one go, with crisp undersides.' },
  { ids: ['dutchOven'], name: 'An enameled Dutch oven', does: 'Braises that cook evenly in the oven while you do something else.' },
];

function Tools() {
  const { tools: owned, thermometer } = useSaved();
  const ids = Object.keys(tools) as ToolId[];
  const matters = ids.filter(id => 'cookware' in tools[id] || 'workaround' in tools[id]);
  const worth = buys.filter(b => !b.ids.some(id => owned[id] === 'yes'))
    .map(b => ({ ...b, n: dishes.filter(d => 'steps' in d && d.steps.some(s => [s.pan, ...(s.tools ?? [])].some(t => t && b.ids.includes(t)))).length }))
    .toSorted((a, b) => b.n - a.n);
  return (
    <>
      <p className="note">Match what is in your cupboard to the pictures. “Not sure” counts as not having it, and recipes tell you what to do instead.</p>
      {(worth.length > 0 || thermometer === 'off') && (
        <>
          <h2>Worth buying, in this order</h2>
          <ol className="guide">
            {thermometer === 'off' && <li><b>A new instant-read thermometer.</b> Yours reads wrong, and every safe dinner leans on it.</li>}
            {worth.map(b => <li key={b.name}><b>{b.name}.</b> {b.does} Better for {b.n} of the dishes here.</li>)}
          </ol>
        </>
      )}
      <h2>Check your thermometer</h2>
      <p className="note">Fill a glass with ice, add cold water, wait 3 minutes and stir. Hold the tip in the middle, off the glass. It should settle within about 10 seconds, between 30 and 34.</p>
      <Pick quiet label="Thermometer in ice water" value={thermometer} options={['good', 'off'] as const} show={v => (v === 'good' ? 'It reads right' : 'Off, or slow')} onPick={v => save({ thermometer: v })} />
      <h2>What do you have?</h2>
      <ToolList ids={matters} />
      <h2>Everything else</h2>
      <ToolList ids={ids.filter(id => !matters.includes(id))} />
    </>
  );
}

export function Temps() {
  return (
    <>
      <p className="note">Probe the thickest part, away from bone and pan. Color does not tell you.</p>
      <ul className="temps">
        {(Object.values(temps) as Temp[]).map(t => (
          <li key={t.food}>
            <b>{t.food}</b>
            <dl>
              <div><dt>Safe minimum</dt><dd>{t.safe}</dd>{t.note && <small>{t.note}</small>}</div>
              {t.best && <div><dt>Best eating</dt><dd>{t.best}</dd><small>{t.bestNote}</small></div>}
              {t.lower && <div className="lower"><dt>Preference, below the safe minimum</dt><dd>{t.lower}</dd><small>{t.lowerNote}</small></div>}
            </dl>
          </li>
        ))}
      </ul>
      <p className="note">Source: foodsafety.gov, safe minimum internal temperatures.</p>
    </>
  );
}

function Settings() {
  const { salt, backup: last, pots } = useSaved();
  const kept = useKept();
  const file = useRef<HTMLInputElement>(null);
  const [said, setSaid] = useState('');
  const keep = async () => {
    try {
      const f = await backup();
      if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] });
      else {
        const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(f), download: f.name });
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      }
      save({ backup: Date.now() });
      setSaid('Backup saved.');
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setSaid('That did not work. Nothing was changed. Try again.');
    }
  };
  const load = async (f?: File) => {
    if (!f || !confirm('Replace everything in the app with this backup?')) return;
    try {
      await restore(f);
      setSaid('Everything from that backup is back.');
    } catch {
      setSaid('That file is not a By Heart backup, or it is damaged. Nothing was changed.');
    }
  };
  return (
    <>
      <h2>Your salt</h2>
      <p className="note">A teaspoon of one brand can hold twice as much salt as another. The box says which you have.</p>
      <Pick quiet label="Salt brand" value={salt} options={Object.keys(salts) as Salt[]} show={s => salts[s].name} onPick={s => save({ salt: s })} />
      <h2>Your data</h2>
      <p className="note">
        Everything you enter stays on this phone. {installed() ? 'By Heart is on your home screen, which is the safest place for it.' : 'You are in a browser tab, where Safari can clear it after a week without use. Add By Heart to your home screen to keep it.'}
        {kept !== undefined && (kept ? ' The browser has agreed not to clear it.' : ' The browser has not promised to keep it.')}
      </p>
      <p className="note">A backup holds your plans, notes, settings and photos in one file. Save it to Files or iCloud Drive. {last ? `Last one: ${shortDate(iso(last))}.` : 'You have not saved one yet.'}</p>
      <div className="acts"><button className="primary" onClick={keep}>Save a backup</button><button className="quiet" onClick={() => file.current?.click()}>Restore a backup</button></div>
      <input ref={file} type="file" accept="application/json,.json" hidden onChange={e => { void load(e.target.files?.[0]); e.target.value = ''; }} />
      <p role="status">{said}</p>
      {pots.length > 0 && <><h2>Your pots</h2><ul className="list">{pots.map(p => <li key={p.name}><span className="tick"><b>{p.name}</b><small>{p.g} g empty</small></span><button className="swap" onClick={() => save({ pots: pots.filter(x => x !== p) })}>Remove</button></li>)}</ul></>}
      {Object.keys(photos).length > 0 && <><h2>Photo credits</h2><p className="note">From Pexels, free to use.</p><ul className="plainlist">{Object.values(photos).map(p => <li key={p.src}><a href={p.url} target="_blank" rel="noreferrer">{p.alt}</a></li>)}</ul></>}
    </>
  );
}
