import { useEffect, useRef, useState } from 'react';
import type { Method, Recipe, Servings } from '../data/types.ts';
import { ingredients, salts } from '../data/ingredients.ts';
import { tools, type ToolId } from '../data/kitchen.ts';
import { about, amount, at, fill, minutesToPlate, shopping, stepsFor } from '../lib/recipe.ts';
import { cook, save, useSaved } from '../lib/store.ts';
import { photos } from '../data/photos.ts';
import { useReadingPlace } from '../lib/device.ts';
import { Pick } from '../ui/Pick.tsx';
import { Timers } from '../ui/Timers.tsx';
import { useWorkaround } from '../ui/ToolList.tsx';
import { ToolPic } from '../ui/ToolPic.tsx';

const METHOD = { fryer: 'Air fryer', oven: 'Oven' };
const long = (min: number) => `${min >= 60 ? `${Math.floor(min / 60)} hr ` : ''}${min % 60 ? `${min % 60} min` : ''}`.trim();

export function RecipePage({ recipe, onKitchen }: { recipe: Recipe; onKitchen: () => void }) {
  const { cooking, cooked, salt } = useSaved();
  const last = cooked.findLast(c => c.recipe === recipe.id);
  const [n, setN] = useState<Servings>(cooking?.servings ?? last?.servings ?? (recipe.tag === 'B' ? 4 : 1));
  const [method, setMethod] = useState<Method>(cooking?.method ?? last?.method ?? recipe.methods[0]);
  const page = useRef<HTMLElement>(null);
  useReadingPlace(page);
  useEveryMinute();
  const without = useWorkaround();
  const steps = stepsFor(recipe, method, n);
  const gear = [...new Set(steps.flatMap(s => [s.pan, ...(s.tools ?? [])]))].filter((t): t is ToolId => !!t);
  const minutes = Math.round(minutesToPlate(steps, 0, n) / 5) * 5;
  const photo = photos[recipe.id];
  const skills = recipe.skills.map((s, i) => (i ? s[0].toLowerCase() + s.slice(1) : s));

  return (
    <main className="recipe" ref={page}>
      {photo ? <img className="cover" src={photo.src} alt={photo.alt} /> : <h1 className="cover blank">{recipe.name}</h1>}
      <article>
        {photo && <h1>{recipe.name}</h1>}
        <p className="lede">{recipe.line}</p>

        {cooking ? (
          <p className="note">You are cooking this now: {n} {n === 1 ? 'serving' : 'servings'}, {METHOD[method].toLowerCase()}.</p>
        ) : (
          <div className="choices">
            <Pick label="Servings" value={n} options={[1, 2, 4] as const} show={String} onPick={setN} />
            {recipe.methods.length > 1 && <Pick label="Cook in" value={method} options={recipe.methods} show={m => METHOD[m]} onPick={setMethod} />}
          </div>
        )}
        <p className="note">
          {at(recipe.scaleNote, n)} {recipe.tag === 'B' ? 'Reheats well.' : 'Best eaten fresh.'}{' '}
          {last ? `Last cooked ${new Date(last.at).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}, for ${last.servings}.` : !recipe.tested && 'Not yet tested in this kitchen.'}
        </p>

        <h2>Ingredients</h2>
        <ul className="uses">
          {shopping(steps, n).map(({ ing, g }) => {
            const a = amount(ing, g, salt);
            return (
              <li key={ing}>
                <span className="qty">{a.main}</span>
                <span>
                  {ingredients[ing].name}<small>{[a.also, ingredients[ing].store].filter(Boolean).join(', ')}</small>
                  {ing === 'kosherSalt' && <button className="plain" onClick={onKitchen}>Measured for {salts[salt].name}. Change</button>}
                </span>
              </li>
            );
          })}
        </ul>

        <h2>Tools</h2>
        <ul className="gear">{gear.map(id => <li key={id}><ToolPic id={id} />{tools[id].name}</li>)}</ul>
        {gear.filter(without).map(id => <p key={id} className="note"><b>No {tools[id].name.toLowerCase()}?</b> {without(id)}</p>)}
        <button className="plain" onClick={onKitchen}>My kitchen: how to recognize each one, and what you have</button>

        <h2>What you will practice</h2>
        <p>{skills.slice(0, -1).join(', ')} and {skills.at(-1)}.</p>

        <h2>On the plate</h2>
        <ol className="guide">{recipe.plating.map(p => <li key={p}>{p}</li>)}</ol>
        {recipe.reheat && <><h2>Later in the week</h2><ol className="guide">{recipe.reheat.map(p => <li key={p}>{fill(p)}</li>)}</ol></>}
      </article>
      <footer>
        {cooking ? (
          <>
            <Timers timers={cooking.timers} />
            <div className="pair">
              <button className="primary" onClick={() => cook({ away: false })}>Keep cooking</button>
              <button className="quiet" onClick={() => confirm('Stop this cook? Your place and its timers will be cleared.') && save({ cooking: null })}>Stop</button>
            </div>
          </>
        ) : (
          <button className="primary" onClick={() => save({ cooking: { recipe: recipe.id, step: steps[0].id, at: Date.now(), started: Date.now(), servings: n, method, timers: [] } })}>
            Start cooking<small><span className="wide">{long(minutes)}. </span>On the table about {about(Date.now() + minutes * 60000)}</small>
          </button>
        )}
      </footer>
    </main>
  );
}

/** Keeps the time dinner would be ready honest while the page sits open. */
function useEveryMinute() {
  const [, tick] = useState(0);
  useEffect(() => {
    const again = () => tick(x => x + 1);
    const t = setInterval(again, 60000);
    document.addEventListener('visibilitychange', again);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', again);
    };
  }, []);
}
