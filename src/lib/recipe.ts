import type { By, Choice, Dish, Formula, Heat, Picks, Servings, Step } from '../data/types.ts';
import { temps, type TempKey } from '../data/temps.ts';
import { ingredients, nutrients, salts, type IngredientId, type Nutrition, type Salt } from '../data/ingredients.ts';

/** The value for this serving size. */
export function at<T>(v: By<T>, n: Servings): T {
  return typeof v === 'object' && v !== null && 1 in v && 2 in v ? (v as Record<Servings, T>)[n] : (v as T);
}

export const servingsOf = (d: Dish): Servings[] => d.serves ?? [1, 2, 4];
export const firstPicks = (f: Formula): Picks => Object.fromEntries(f.slots.map(s => [s.id, [s.options[0].ing]]));
const made = (d: Dish, c: Choice) => ('make' in d ? d.make({ ...firstPicks(d), ...c.picks }) : d);

/** The steps for one way of cooking a dish, with swaps and the short version already worked in. */
export function stepsFor(d: Dish, c: Choice): Step[] {
  const n = c.servings;
  const swaps = d.swaps?.filter(s => c.swaps?.[s.out] === s.in) ?? [];
  return made(d, c).steps
    .filter(s => (!s.method || s.method === c.method) && (!s.servings || s.servings.includes(n)) && !(c.short && at(s.short, n) === '' && !s.timers))
    .map(s => ({
      ...s,
      text: at(swaps.find(w => w.text?.[s.id])?.text?.[s.id] ?? ((c.short && at(s.short, n)) || s.text), n),
      uses: s.uses?.map(u => {
        const w = swaps.find(x => x.out === u.ing);
        return w ? { ...u, ing: w.in, g: at(u.g, n) * w.ratio } : u;
      }),
    }));
}

/** Sugar and fiber are part of the carbs, and saturated fat part of the fat, so those cap what an unknown could add. */
const cap = { fiber: 2, sugar: 2, addedSugar: 2, satFat: 3 } as Record<string, number>;

/** Calories and the rest for one portion, added up from the weights. An unknown that could add half a gram makes that total unknown. */
export function nutrition(d: Dish, c: Choice, find: (id: string) => Dish | undefined): Nutrition {
  const n = c.servings;
  const parts = stepsFor(d, { ...c, short: false }).flatMap(s => s.uses ?? []).map(u => [at(u.g, n) * (u.eaten ?? 1) / 100, ingredients[u.ing].n] as const);
  const parent = d.from && find(d.from.recipe);
  if (parent) {
    const one = nutrition(parent, { servings: 4, method: parent.methods[0] }, find);
    parts.push([at(d.from!.portions, n), nutrients.map(k => one[k])]);
  }
  return Object.fromEntries(nutrients.map((k, i) => {
    let sum = 0;
    for (const [g, v] of parts) {
      if (v[i] === null && !(k in cap && v[cap[k]] !== null && g * v[cap[k]]! / n < 0.5)) return [k, null];
      sum += g * (v[i] ?? 0) / n;
    }
    return [k, sum];
  })) as Nutrition;
}
export const portionG = (d: Dish, c: Choice) => Math.round(at(made(d, c).cookedG, c.servings) / c.servings);

const FRACTIONS: Record<number, string> = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' };
const count = (x: number) => `${Math.floor(x) || ''}${FRACTIONS[x % 1]}`;

function spoons(tsp: number): string {
  if (tsp < 0.2) return 'a pinch';
  if (tsp >= 6) return `${count(Math.round((tsp / 3) * 2) / 2)} tbsp`;
  const quarter = Math.max(0.25, Math.round(tsp * 4) / 4);
  return quarter >= 3 && (quarter / 3) % 0.5 === 0 ? `${count(quarter / 3)} tbsp` : `${count(quarter)} tsp`;
}

/** Grams lead, except for small spoonfuls, where a kitchen scale is unreliable. */
export function amount(id: IngredientId, g: number, salt: Salt): { main: string; also?: string } {
  const { each } = ingredients[id];
  const tsp = id === 'kosherSalt' ? salts[salt].tsp : ingredients[id].tsp;
  const grams = `${g < 10 ? Math.round(g * 10) / 10 : Math.round(g)} g`;
  if (tsp) return g < 15 ? { main: spoons(g / tsp), also: grams } : { main: grams, also: spoons(g / tsp) };
  if (!each) return { main: grams };
  const k = Math.max(0.5, Math.round((g / each[0]) * 2) / 2);
  return { main: grams, also: `${count(k)} ${k > 1 ? each[2] : each[1]}` };
}

/** What goes in the cart: whole things, the way a shop sells them. */
export function inShop(id: IngredientId, g: number, salt: Salt, more?: boolean): string {
  const { buy, each, kind } = ingredients[id];
  const { main, also } = amount(id, g, salt);
  const unit = more ? each : buy ?? each;
  if (!unit) return more ? `${main} more` : kind === 'staple' ? `One pack lasts. This takes ${also && g >= 15 ? also : main}` : main;
  const n = Math.max(1, Math.ceil(g / unit[0] - 0.1));
  return `${n} ${more ? 'more ' : ''}${unit[n > 1 ? 2 : 1]}${buy ? '' : `, ${main}`}`;
}

/** Everything that goes in, added up across the steps. */
export function shopping(d: Dish, c: Choice): { ing: IngredientId; g: number }[] {
  const sum = new Map<IngredientId, number>();
  for (const s of stepsFor(d, c)) for (const u of s.uses ?? []) sum.set(u.ing, (sum.get(u.ing) ?? 0) + at(u.g, c.servings));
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

/** What a {kind:id} in the copy stands for, unless it is a timer. */
export function token(kind: string, id: string, from = Date.now()): string {
  // {temp:fish} is the safe minimum. {best:}, {lower:}, {pull:} and {pullLower:} are the others beside it.
  if (kind !== 'set' && kind !== 'day') return (temps[id as TempKey] as unknown as Record<string, string>)[kind === 'temp' ? 'safe' : kind];
  if (kind === 'set') return `${id}°F`;
  return new Date(from + Number(id) * 864e5).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
}
export const fill = (s: string, from?: number) => s.replace(/\{(\w+):(\w+)\}/g, (_, kind, id) => token(kind, id, from));

/** Minutes from this step until the plate is ready. 0 once it is. */
export function minutesToPlate(steps: Step[], from: number, n: Servings): number {
  const plate = steps.findIndex(s => s.kind === 'plate');
  return steps.slice(from, plate + 1).reduce((sum, s) => sum + at(s.min, n), 0);
}

/** Rounded to 5 minutes, because it is an estimate. */
export const about = (time: number) => new Date(Math.round(time / 3e5) * 3e5).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/ [AP]M/, '');
