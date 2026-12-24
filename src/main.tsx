import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { dish } from './data/dishes.ts';
import { ignoreDoubleTaps, installed, startOffline, unlockSound, useNow } from './lib/device.ts';
import { startNav, useRoute } from './lib/nav.ts';
import { iso, missed } from './lib/plan.ts';
import { stepsFor } from './lib/recipe.ts';
import { cook, save, saved, useSaved } from './lib/store.ts';
import { Cook } from './screens/Cook.tsx';
import { Install } from './screens/Install.tsx';
import { Kitchen } from './screens/Kitchen.tsx';
import { Meal } from './screens/Meal.tsx';
import { RecipePage } from './screens/Recipe.tsx';
import { PickMeal, Recipes, UseUp } from './screens/Recipes.tsx';
import { putAway, Shop } from './screens/Shop.tsx';
import { Week } from './screens/Week.tsx';
import { Icon } from './ui/Icon.tsx';
import { Timers } from './ui/Timers.tsx';
import { Told } from './ui/Told.tsx';

const places = { week: 'Week', recipes: 'Recipes', shop: 'Shop', kitchen: 'Kitchen' } as const;

function App() {
  const { cooking, useInBrowser } = useSaved();
  const [place, id, extra] = useRoute();
  // A new day, noticed even if the app was left open overnight.
  const today = iso(useNow(36e5));
  useEffect(() => {
    const { cart, cartDay } = saved();
    if (cart.length && cartDay && cartDay < today) putAway(cartDay);
    if (saved().plan.some(p => p.date && p.date < today)) save({ plan: missed(saved().plan) });
  }, [today]);
  const d = dish(id);
  const now = dish(cooking?.recipe);
  if (!installed() && !useInBrowser && !cooking && matchMedia('(pointer: coarse)').matches) return <Install />;
  if (cooking && now && !cooking.away) return <Cook recipe={now} cooking={cooking} />;
  if (place === 'dish' && d) return <RecipePage key={d.id} d={d} extra={extra} />;
  return (
    <div className="shell">
      {place === 'recipes' ? <Recipes /> : place === 'use' ? <UseUp /> : place === 'pick' ? <PickMeal date={id} /> : place === 'meal' ? <Meal id={id} /> : place === 'shop' ? <Shop /> : place === 'kitchen' ? <Kitchen tab={id} /> : <Week />}
      <div className="dock">
        <Told />
        {cooking && now && (
          <div className="resume">
            <a href="#/cook" onClick={() => cook({ away: false })}><b>{now.name}</b><small>Step {Math.max(0, stepsFor(now, cooking).findIndex(s => s.id === cooking.step)) + 1}. Go back to it</small></a>
            <Timers timers={cooking.timers} />
          </div>
        )}
        <nav className="tabs">
          {Object.entries(places).map(([k, name]) => (
            <a key={k} href={`#/${k}`} aria-current={k === (place in places ? place : { use: 'recipes' }[place] ?? 'week') ? 'page' : undefined}><Icon n={k as keyof typeof places} />{name}</a>
          ))}
        </nav>
      </div>
    </div>
  );
}

ignoreDoubleTaps();
addEventListener('click', unlockSound);
startNav();
startOffline();
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
