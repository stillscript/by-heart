import { nutrients } from '../data/ingredients.ts';
import type { Dish } from '../data/types.ts';
import { iso, macros } from './plan.ts';
import { portionG } from './recipe.ts';
import type { Cooked } from './store.ts';

/** One portion of a cooked meal, as it will be logged. Splitting it into more portions makes each one smaller. */
export function portion(d: Dish, c: Cooked) {
  const portions = c.portions ?? c.servings;
  const share = c.servings / portions;
  const n = macros(d, c);
  const per = Object.fromEntries(nutrients.map(k => {
    const v = c.fix && k in c.fix ? c.fix[k] : n[k] === null ? null : n[k]! * share;
    return [k, v === null ? null : k === 'kcal' || k === 'sodium' ? Math.round(v) : Math.round(v * 10) / 10];
  })) as typeof n;
  return { portions, portionG: Math.round(c.weight ? c.weight / portions : portionG(d, c) * share), estimate: !c.weight, per };
}

/** The exact line Tally reads. Unknown stays null. */
export const tallyLine = (d: Dish, c: Cooked) => {
  const { portions, portionG, estimate, per } = portion(d, c);
  return JSON.stringify({ app: 'mise', v: 1, id: d.id, name: d.name, cookedOn: iso(c.at), portions, portionG, estimate, per });
};
