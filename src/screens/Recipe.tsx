import { useState } from 'react';
import type { Method, Recipe, Servings } from '../data/types.ts';
import { ingredients } from '../data/ingredients.ts';
import { tools, type ToolId } from '../data/kitchen.ts';
import { amount, at, shopping, stepsFor, withTemps } from '../lib/recipe.ts';
import { save } from '../lib/store.ts';
import { photos } from '../data/photos.ts';
import { ToolPic } from '../ui/ToolPic.tsx';

const METHOD = { fryer: 'Air fryer', oven: 'Oven' };

export function RecipePage({ recipe }: { recipe: Recipe }) {
  const [n, setN] = useState<Servings>(recipe.tag === 'B' ? 4 : 1);
  const [method, setMethod] = useState<Method>(recipe.methods[0]);
  const steps = stepsFor(recipe, method, n);
  const gear = [...new Set(steps.flatMap(s => [s.pan, ...(s.tools ?? [])]))].filter((t): t is ToolId => !!t);
  const photo = photos[recipe.id];

  return (
    <main className="recipe">
      {photo ? <img className="cover" src={photo.src} alt={photo.alt} /> : <h1 className="cover blank">{recipe.name}</h1>}
      <article>
        {photo && <h1>{recipe.name}</h1>}
        <p className="lede">{recipe.line}</p>
        <p className="facts">{recipe.tag === 'B' ? 'Reheats well' : 'Best eaten fresh'}{!recipe.tested && '. Untested until you cook it'}.</p>

        <div className="choices">
          <Pick label="Servings" value={n} options={[1, 2, 4] as const} show={String} onPick={setN} />
          {recipe.methods.length > 1 && <Pick label="Cook in" value={method} options={recipe.methods} show={m => METHOD[m]} onPick={setMethod} />}
        </div>
        <p className="note">{at(recipe.scaleNote, n)}</p>

        <h2>Ingredients</h2>
        <ul className="uses">
          {shopping(steps, n).map(({ ing, g }) => {
            const a = amount(ing, g);
            return <li key={ing}><span className="qty">{a.main}</span><span>{ingredients[ing].name}<small>{[a.also, ingredients[ing].store].filter(Boolean).join(', ')}</small></span></li>;
          })}
        </ul>

        <h2>Tools</h2>
        <ul className="tools">
          {gear.map(t => <li key={t}><ToolPic id={t} /><span>{tools[t].name}<small>{tools[t].spot}{'workaround' in tools[t] && ` No? ${(tools[t] as { workaround: string }).workaround}`}</small></span></li>)}
        </ul>

        <h2>On the plate</h2>
        <ol className="guide">{recipe.plating.map(p => <li key={p}>{p}</li>)}</ol>
        {recipe.reheat && <><h2>Later in the week</h2><ol className="guide">{recipe.reheat.map(p => <li key={p}>{withTemps(p)}</li>)}</ol></>}
      </article>
      <footer><button className="primary" onClick={() => save({ cooking: { recipe: recipe.id, step: 0, servings: n, method, timers: [] } })}>Start cooking</button></footer>
    </main>
  );
}

function Pick<T extends string | number>({ label, value, options, show, onPick }: { label: string; value: T; options: readonly T[]; show: (v: T) => string; onPick: (v: T) => void }) {
  return (
    <fieldset className="pick">
      <legend>{label}</legend>
      {options.map(o => <button key={o} aria-pressed={o === value} onClick={() => onPick(o)}>{show(o)}</button>)}
    </fieldset>
  );
}
