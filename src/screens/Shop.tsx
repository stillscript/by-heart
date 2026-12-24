import { useState } from 'react';
import { dish } from '../data/dishes.ts';
import { ingredients, sections, type IngredientId, type Store } from '../data/ingredients.ts';
import { amount } from '../lib/recipe.ts';
import { dayName, iso, upcoming, wants, type Want } from '../lib/plan.ts';
import { save, saved, toggle, useSaved } from '../lib/store.ts';
import { Icon } from '../ui/Icon.tsx';
import { Pick } from '../ui/Pick.tsx';

const stores: Store[] = ['Costco', "Trader Joe's", 'Food Lion'];

export function Shop() {
  const s = useSaved();
  const [moving, setMoving] = useState(false);
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);
  const all = wants(s);
  const buy = all.filter(w => !w.have);
  const left = buy.filter(w => !s.cart.includes(w.ing));
  const inCart = buy.filter(w => s.cart.includes(w.ing));
  const extras = s.extras.filter(x => !s.cart.includes(x));
  const tonight = s.plan.find(p => p.recipe && p.date === iso());
  const storeOf = (i: IngredientId) => s.stores[i] ?? ingredients[i].store;
  const check = (x: string) => (setDone(false), save({ cart: toggle(s.cart, x) }));

  /** Marks things as in the house for every planned meal that needs them. Staples go to the pantry. */
  const own = (ids: IngredientId[], shopped?: string) => save({
    plan: saved().plan.map(p => (p.recipe && (!p.date || p.date >= iso()) ? { ...p, bought: [...new Set([...(p.bought ?? []), ...ids])], shopped: shopped ?? p.shopped } : p)),
    pantry: { ...saved().pantry, ...Object.fromEntries(ids.filter(i => ingredients[i].kind === 'staple').map(i => [i, 'have'])) },
  });
  const need = (i: IngredientId) => save({
    plan: s.plan.map(p => ({ ...p, bought: p.bought?.filter(x => x !== i) })),
    pantry: { ...s.pantry, ...(ingredients[i].kind === 'staple' && { [i]: 'out' }) },
  });
  const finish = () => {
    own(inCart.map(w => w.ing), iso());
    save({ extras, cart: [] });
    setDone(true);
  };
  const why = (w: Want) => [...new Set(w.meals.map(p => `${dayName(p.date)}: ${dish(p.recipe)!.name}`))];
  const row = (w: Want) => {
    const i = ingredients[w.ing];
    const a = amount(w.ing, w.g, s.salt);
    return (
      <li key={w.ing}>
        <button className="tick" role="checkbox" aria-checked={false} onClick={() => check(w.ing)}>
          <span className="tickbox" /><span><b>{i.name}</b><small>{i.kind === 'staple' && i.section !== 'Produce' ? 'A staple. One pack lasts.' : [a.also, a.main].filter(Boolean).join(', ')}</small><small className="why">{why(w)[0]}{w.meals.length > 1 && `, and ${w.meals.length - 1} more`}</small></span>
        </button>
        {moving ? <Pick quiet label={`Store for ${i.name}`} value={storeOf(w.ing)} options={stores} show={String} onPick={store => save({ stores: { ...s.stores, [w.ing]: store } })} />
          : <button className="swap" onClick={() => own([w.ing])} aria-label={`Already have ${i.name}`}>Have it</button>}
      </li>
    );
  };

  return (
    <main className="page shop">
      <section>
        <h1>Shop</h1>
        {buy.length + extras.length === 0 && !inCart.length ? (
          <p className="empty">{done ? 'Put away. ' : ''}{upcoming(s).some(p => p.recipe) ? 'You have everything for the meals you planned.' : 'Plan a meal and what it needs shows up here, sorted by store.'}</p>
        ) : <p className="note">For {upcoming(s).filter(p => p.recipe).length} planned {upcoming(s).filter(p => p.recipe).length === 1 ? 'meal' : 'meals'}. {left.length + extras.length} to go.</p>}
        {done && tonight && <a className="go" href={`#/dish/${tonight.recipe}/${tonight.id}`}>Cook {dish(tonight.recipe)!.name} tonight<Icon n="next" /></a>}
        <form className="field" onSubmit={e => { e.preventDefault(); if (text.trim() && !s.extras.includes(text.trim())) save({ extras: [...s.extras, text.trim()] }); setText(''); }}>
          <input aria-label="Add something else" placeholder="Add something else" value={text} onChange={e => setText(e.target.value)} enterKeyHint="done" /><button disabled={!text.trim()}>Add</button>
        </form>
        {left.length > 0 && <button className="plain" aria-pressed={moving} onClick={() => setMoving(!moving)}>{moving ? 'Done moving' : 'Move things to another store'}</button>}
        {inCart.length + s.cart.length > 0 && <button className="primary" onClick={finish}>Done shopping<small>{inCart.length + s.extras.length - extras.length} in the cart</small></button>}
      </section>
      <section>
        {stores.map(store => {
          const here = left.filter(w => storeOf(w.ing) === store);
          return here.length > 0 && (
            <div key={store}>
              <h2>{store}</h2>
              {sections.map(sec => { const list = here.filter(w => ingredients[w.ing].section === sec); return list.length > 0 && <div key={sec}><h3>{sec}</h3><ul className="list">{list.map(row)}</ul></div>; })}
            </div>
          );
        })}
        {extras.length > 0 && <><h2>Also</h2><ul className="list">{extras.map(x => <li key={x}><button className="tick" role="checkbox" aria-checked={false} onClick={() => check(x)}><span className="tickbox" /><b>{x}</b></button><button className="swap" aria-label={`Remove ${x}`} onClick={() => save({ extras: s.extras.filter(y => y !== x) })}>Remove</button></li>)}</ul></>}
        {s.cart.length > 0 && <><h2>In the cart</h2><ul className="list off">{s.cart.map(x => <li key={x}><button className="tick" role="checkbox" aria-checked onClick={() => check(x)}><span className="tickbox"><Icon n="check" /></span><b>{x in ingredients ? ingredients[x as IngredientId].name : x}</b></button></li>)}</ul></>}
        {all.some(w => w.have) && (
          <details className="more-of">
            <summary>Still got these? ({all.filter(w => w.have).length})</summary>
            <p className="note">Your meals need them and they are marked as in the house. Look before you leave.</p>
            <ul className="list">{all.filter(w => w.have).map(w => <li key={w.ing}><span className="tick"><b>{ingredients[w.ing].name}</b></span><button className="swap" onClick={() => need(w.ing)} aria-label={`Out of ${ingredients[w.ing].name}`}>I’m out</button></li>)}</ul>
          </details>
        )}
      </section>
    </main>
  );
}
