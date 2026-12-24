import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { dish } from './data/dishes.ts';
import { ignoreDoubleTaps, installed, startOffline, unlockSound } from './lib/device.ts';
import { startNav, useRoute } from './lib/nav.ts';
import { stepsFor } from './lib/recipe.ts';
import { cook, useSaved } from './lib/store.ts';
import { Cook } from './screens/Cook.tsx';
import { Install } from './screens/Install.tsx';
import { Kitchen } from './screens/Kitchen.tsx';
import { Meal } from './screens/Meal.tsx';
import { RecipePage } from './screens/Recipe.tsx';
import { PickMeal, Recipes, Told, UseUp } from './screens/Recipes.tsx';
import { Shop } from './screens/Shop.tsx';
import { Week } from './screens/Week.tsx';
import { Icon } from './ui/Icon.tsx';
import { Timers } from './ui/Timers.tsx';

const places = { week: 'Week', recipes: 'Recipes', shop: 'Shop', kitchen: 'Kitchen' } as const;

function App() {
  const { cooking, useInBrowser } = useSaved();
  const [place, id, extra] = useRoute();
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
