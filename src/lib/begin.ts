import type { Choice, Dish } from '../data/types.ts';
import { go } from './nav.ts';
import { stepsFor } from './recipe.ts';
import { save, type Planned } from './store.ts';

export function begin(d: Dish, c: Choice, p?: Planned) {
  const { servings, method, swaps, picks, short } = c;
  save({ cooking: { recipe: d.id, step: stepsFor(d, c)[0].id, at: Date.now(), started: Date.now(), servings, method, swaps, picks, short, timers: [], plan: p?.id, guest: p?.guest } });
  go('#/cook');
}
