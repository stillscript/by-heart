import type { By, Heat, Method, Recipe, Servings, Step } from '../data/types.ts';
import { temps, type TempKey } from '../data/temps.ts';
import { ingredients, type IngredientId } from '../data/ingredients.ts';

/** The value for this serving size. */
export function at<T>(v: By<T>, n: Servings): T {
  return typeof v === 'object' && v !== null && 1 in v && 2 in v && 4 in v ? v[n] : (v as T);
}

export const stepsFor = (r: Recipe, method: Method, n: Servings): Step[] =>
  r.steps.filter(s => (!s.method || s.method === method) && (!s.servings || s.servings.includes(n)));

const FRACTIONS: Record<number, string> = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' };
const count = (x: number) => `${Math.floor(x) || ''}${FRACTIONS[x % 1]}`;

function spoons(tsp: number): string {
  if (tsp < 0.2) return 'a pinch';
  if (tsp >= 6) return `${count(Math.round((tsp / 3) * 2) / 2)} tbsp`;
  const quarter = Math.max(0.25, Math.round(tsp * 4) / 4);
  return quarter >= 3 && (quarter / 3) % 0.5 === 0 ? `${count(quarter / 3)} tbsp` : `${count(quarter)} tsp`;
}

/** Grams lead, except for small spoonfuls, where a kitchen scale is unreliable. */
export function amount(id: IngredientId, g: number): { main: string; also?: string } {
  const { tsp, each } = ingredients[id];
  const grams = `${g < 10 ? Math.round(g * 10) / 10 : Math.round(g)} g`;
  if (tsp) return g < 15 ? { main: spoons(g / tsp), also: grams } : { main: grams, also: spoons(g / tsp) };
  if (!each) return { main: grams };
  const k = Math.max(0.5, Math.round((g / each[0]) * 2) / 2);
  return { main: grams, also: `${count(k)} ${k > 1 ? each[2] : each[1]}` };
}

/** Everything that goes in, added up across the steps. */
export function shopping(steps: Step[], n: Servings): { ing: IngredientId; g: number }[] {
  const sum = new Map<IngredientId, number>();
  for (const s of steps) for (const u of s.uses ?? []) sum.set(u.ing, (sum.get(u.ing) ?? 0) + at(u.g, n));
  return [...sum].map(([ing, g]) => ({ ing, g }));
}

const BURNER = { low: 1, 'medium-low': 2, medium: 3, 'medium-high': 4, high: 5 };
export const ofF = (f: number) => (f <= 300 ? 2 : f <= 360 ? 3 : f <= 400 ? 4 : 5);

/** One cool-to-hot scale, 1 to 5, for burners, ovens and timers. */
export function heatOf(h?: Heat): number {
  if (!h) return 1;
  if (h.on === 'burner') return BURNER[h.level];
  if (h.on === 'oven') return ofF(h.setF);
  return ofF(Math.max(h.left?.setF ?? 0, h.right?.setF ?? 0));
}

/** Fills in {temp:key} from the one temperature file. */
export const withTemps = (s: string) => s.replace(/\{temp:(\w+)\}/g, (_, key: TempKey) => temps[key].safe);
