import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { ignoreDoubleTaps, installed, startOffline, unlockSound } from './lib/device.ts';
import { useSaved } from './lib/store.ts';
import thighs from './data/recipes/chicken-thighs.ts';
import { Cook } from './screens/Cook.tsx';
import { Install } from './screens/Install.tsx';
import { Kitchen } from './screens/Kitchen.tsx';
import { RecipePage } from './screens/Recipe.tsx';

function App() {
  const { cooking, useInBrowser } = useSaved();
  const [kitchen, setKitchen] = useState(false);
  if (!installed() && !useInBrowser && !cooking && matchMedia('(pointer: coarse)').matches) return <Install />;
  if (cooking && !cooking.away) return <Cook recipe={thighs} cooking={cooking} />;
  return (
    <>
      <RecipePage recipe={thighs} onKitchen={() => setKitchen(true)} />
      {kitchen && <Kitchen onClose={() => setKitchen(false)} />}
    </>
  );
}

ignoreDoubleTaps();
addEventListener('click', unlockSound);
startOffline();
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
