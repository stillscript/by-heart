import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { useSaved } from './lib/store.ts';
import thighs from './data/recipes/chicken-thighs.ts';
import { Cook } from './screens/Cook.tsx';
import { RecipePage } from './screens/Recipe.tsx';

function App() {
  const { cooking } = useSaved();
  return cooking ? <Cook recipe={thighs} cooking={cooking} /> : <RecipePage recipe={thighs} />;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
