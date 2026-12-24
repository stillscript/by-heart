import { ingredients, type IngredientId } from '../data/ingredients.ts';
import { dish, recipes } from '../data/dishes.ts';
import type { ToolId } from '../data/kitchen.ts';
import type { Choice, Dish, Method } from '../data/types.ts';
import { firstPicks, minutesToPlate, nutrition, servingsOf, shopping, stepsFor } from './recipe.ts';
import type { Cooked, Planned, Saved } from './store.ts';

/** Days are plain "2027-01-03" text, in the phone's own time zone. */
export const iso = (d: Date | number = Date.now()) => new Date(d).toLocaleDateString('sv');
const noon = (date: string) => new Date(`${date}T12:00`);
export const plus = (date: string, days: number) => { const d = noon(date); d.setDate(d.getDate() + days); return iso(d); };
export const between = (a: string, b: string) => Math.round((+noon(b) - +noon(a)) / 864e5);
export const weekday = (date: string) => noon(date).toLocaleDateString('en-US', { weekday: 'long' });
export const shortDate = (date: string) => noon(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
export function dayName(date: string, today = iso()) {
  const n = date ? between(today, date) : NaN;
  return !date ? 'Soon' : n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n === -1 ? 'Yesterday' : n > 0 && n < 7 ? weekday(date) : shortDate(date);
}

/** The same day in the middle of a sentence: "today", but "Tuesday". */
export const dayInText = (date: string) => dayName(date).replace(/^(Today|Tomorrow|Yesterday)$/, w => w.toLowerCase());
export const onDay = (date: string) => dayInText(date).replace(/^[A-Z]/, d => `on ${d}`);

export const long = (min: number) => [min >= 60 && `${Math.floor(min / 60)} hr`, (min % 60 || min < 60) && `${min % 60} min`].filter(Boolean).join(' ');
export const minutes = (d: Dish, c: Choice) => Math.round(minutesToPlate(stepsFor(d, c), 0, c.servings) / 5) * 5;
export const macros = (d: Dish, c: Choice) => nutrition(d, c, dish);
/** The one grey line under a dish, the same everywhere. */
export function facts(d: Dish, c: Choice) {
  const n = macros(d, c);
  return `${long(minutes(d, c))}, ${Math.round(n.kcal! / 10) * 10} kcal, ${Math.round(n.p!)} g protein`.replace(/(?<!,) /g, '\u00a0');
}

/** Pans many kitchens lack. A cast iron pan and a steel one stand in for each other. */
const special: ToolId[] = ['castIron', 'stainless', 'dutchOven'];
export function bestMethod(d: Dish, owned: Saved['tools']): Method {
  const have = (t: ToolId) => owned[t] === 'yes' || (t !== 'dutchOven' && (owned.castIron === 'yes' || owned.stainless === 'yes'));
  const servings = servingsOf(d)[0];
  return d.methods.find(method => !stepsFor(d, { servings, method }).some(s => s.pan && special.includes(s.pan) && !have(s.pan))) ?? d.methods.at(-1)!;
}

/** How to cook it if nothing else is said: like last time, or batches for 4 and fresh food for 1. What is in `using` goes in first. */
export function usual(d: Dish, s: Saved, using: IngredientId[] = []): Choice {
  const last = s.cooked.findLast(c => c.recipe === d.id);
  const sizes = servingsOf(d);
  const c: Choice = { servings: last?.servings ?? (d.tag === 'B' ? sizes.at(-1)! : sizes[0]), method: last?.method ?? bestMethod(d, s.tools), swaps: last?.swaps };
  if ('make' in d) {
    const picks = Object.fromEntries(d.slots.map(slot => [slot.id, slot.options.map(o => o.ing).filter(i => using.includes(i)).slice(0, slot.max ?? 1)]).filter(([, v]) => v.length));
    c.picks = { ...firstPicks(d), ...last?.picks, ...picks };
  }
  return c;
}

export const upcoming = (s: Saved, today = iso()) => s.plan.filter(p => !p.date || p.date >= today).toSorted((a, b) => (a.date || '9').localeCompare(b.date || '9'));

/** A meal that didn't happen waits under "Soon", for a week or longer if raw food was bought, so the food bought for it isn't forgotten. */
export const missed = (plan: Planned[], today = iso()) => plan.filter(p => !p.date || p.date >= today || (p.recipe && (between(p.date, today) <= 7 || p.bought?.some(i => ingredients[i].keep)))).map(p => (p.date && p.date < today ? { ...p, date: '', frozen: false } : p));

const food = (i: IngredientId) => ingredients[i].name.split(',')[0].toLowerCase();
/** Raw meat or fish that has been in the fridge too long. It no longer counts as in the house. */
export const tooOld = (p: Planned, ing: IngredientId, today = iso()) => !!p.bought?.includes(ing) && !p.frozen && !!p.shopped && between(p.shopped, today) > (ingredients[ing].keep ?? Infinity);

export interface Want { ing: IngredientId; g: number; meals: Planned[]; have: boolean; /** Some of it is here already */ more?: boolean }
/** Everything the planned meals need, duplicates combined. `have` is what is already in the house. */
export function wants(s: Saved, today = iso()): Want[] {
  const sum = new Map<string, Want>();
  const add = (p: Planned, ing: IngredientId, g: number, have: boolean, more?: boolean) => {
    const w = sum.get(ing + have) ?? { ing, g: 0, meals: [], have };
    if (g > 0) sum.set(ing + have, { ...w, more: w.meals.length ? w.more && more : more, g: w.g + g, meals: [...w.meals, p] });
  };
  for (const p of upcoming(s, today)) {
    const d = dish(p.recipe);
    for (const { ing, g } of d ? shopping(d, p) : []) {
      const shelf = ingredients[ing].kind === 'staple' && s.pantry[ing] === 'have';
      const here = shelf ? g : p.bought?.includes(ing) && !tooOld(p, ing, today) ? Math.min(g, p.got?.[ing] ?? g) : 0;
      add(p, ing, here, true);
      add(p, ing, g - here, false, here > 0);
    }
  }
  return [...sum.values()];
}

/** The plan once these things are in the house. Raw food counts its days from the oldest part. */
export function stocked(plan: Planned[], ids: IngredientId[], today = iso()): Planned[] {
  return plan.map(p => {
    const d = dish(p.recipe);
    const mine = d && (!p.date || p.date >= today) ? shopping(d, p).filter(x => ids.includes(x.ing)) : [];
    if (!mine.length) return p;
    const isNew = (i: IngredientId) => !p.bought?.includes(i) || tooOld(p, i, today);
    const raw = mine.filter(x => ingredients[x.ing].keep);
    const newRaw = raw.some(x => isNew(x.ing));
    // Something raw from before is still good, so its earlier day counts.
    const older = p.bought?.some(i => ingredients[i].keep && !isNew(i));
    const more = raw.some(x => x.g > (p.got?.[x.ing] ?? x.g));
    return {
      ...p,
      bought: [...new Set([...(p.bought ?? []), ...mine.map(x => x.ing)])],
      got: { ...p.got, ...Object.fromEntries(mine.map(x => [x.ing, x.g])) },
      shopped: newRaw && !older || more && p.frozen ? today : p.shopped ?? today,
      frozen: newRaw || more ? false : p.frozen,
    };
  });
}
export const toBuy = (s: Saved, p?: Planned) => wants(s).filter(w => !w.have && !s.cart.includes(w.ing) && (!p || w.meals.includes(p)));

/** Three days in the fridge, and never past four. Food made from leftovers keeps the first date. */
export const eatBy = (c: Cooked) => plus(iso(c.since ?? c.at), dish(c.recipe)?.keeps ?? 3);
export const spoiled = (c: Cooked, date = iso()) => date > plus(eatBy(c), 1);
/** What to do with the portions in the fridge. */
export function leftoverNote(c: Cooked, today = iso()) {
  const days = between(eatBy(c), today);
  return days > 1 ? 'Past 4 days, so throw it out.' : days === 1 ? 'One day past its label. Eat it today or throw it out.' : days === 0 ? 'Eat it today.' : `Eat it by ${dayInText(eatBy(c))}.`;
}

/** Safe leftovers of a dish on a day: the fridge first, then the freezer, oldest first. */
export const leftovers = (s: Saved, recipe: string, date = iso()) => {
  const all = s.cooked.filter(c => c.recipe === recipe);
  return { left: all.filter(c => c.left && !spoiled(c, date)), frozen: all.filter(c => c.frozen) };
};
/** What to do when a dinner from leftovers has to use the frozen ones. */
export function thaw(s: Saved, d: Dish, p?: Planned, today = iso()): string | undefined {
  if (!d.from) return;
  const { left, frozen } = leftovers(s, d.from.recipe, p?.date || today);
  if (left.length || !frozen.length) return;
  const name = `the frozen ${dish(d.from.recipe)!.name}`;
  const days = p?.date ? between(today, p.date) : 0;
  return days > 1 ? `Use ${name} for this. Move it to the fridge the night before.`
    : days === 1 ? `Move ${name} to the fridge tonight. You cook ${onDay(p!.date)}.`
    : `Use ${name}. If it is still hard, thaw it in the microwave and cook it right away.`;
}

/** Food the shop cooked is too old to pack after a day, but still fine to eat hot until the third. */
const shopCooked = (ing: IngredientId, shopped: string, today: string) => ing === 'rotisserieChicken' && between(shopped, today) <= 3;

/** Why a meal should not be cooked as planned: raw food that is too old, or leftovers that are gone or will be. */
export function trouble(s: Saved, d: Dish, p?: Planned, today = iso()): string | undefined {
  const old = p?.bought?.find(i => tooOld(p, i, today));
  if (old && shopCooked(old, p!.shopped!, today)) return `The ${food(old)} is from ${shortDate(p!.shopped!)}. Cook only what you will eat today, and pack nothing.`;
  if (old) return `Do not cook the ${food(old)} from ${shortDate(p!.shopped!)} unless it was frozen. It is too old. Buy it fresh first.`;
  if (!d.from) return;
  const name = dish(d.from.recipe)!.name;
  const then = leftovers(s, d.from.recipe, p?.date || today);
  if (then.left.length || then.frozen.length) return;
  const last = leftovers(s, d.from.recipe, today).left.at(-1);
  return last ? `Move this one sooner. Your ${name} has to be eaten by ${dayInText(eatBy(last))}.` : `This needs leftover ${name}, and there is none safe to use. Cook that first.`;
}

export interface Job { text: string; /** Raw food that can be marked as frozen, or as thrown out once it is too old */ raw?: { plan: Planned; ing: IngredientId }; old?: boolean }
/** Short things to do today so a later meal works, and so nothing raw is kept too long. */
export function reminders(s: Saved, today = iso()): Job[] {
  return upcoming(s, today).flatMap(p => [...fromFreezer(s, p, today), ...(p.bought ?? []).flatMap((ing): Job[] => {
    const { keep, thaw = 1 } = ingredients[ing];
    if (!keep || !p.shopped) return [];
    if (p.frozen) {
      if (p.date === today) return [{ text: `Still frozen? Seal the ${food(ing)} in a bag, sink it in cold water, change the water every 30 minutes, then cook it right away.` }];
      return p.date && between(today, p.date) <= thaw ? [{ text: `Move the ${food(ing)} from the freezer to the fridge tonight, on a plate. You cook ${onDay(p.date)}.` }] : [];
    }
    const raw = { plan: p, ing };
    const last = plus(p.shopped, keep);
    if (last < today && shopCooked(ing, p.shopped, today)) return [{ text: `Eat the ${food(ing)} by ${dayInText(plus(p.shopped, 3))}. It is too old to cook ahead with.`, raw, old: true }];
    if (last < today) return [{ text: `Unless you froze it, throw out the ${food(ing)} from ${shortDate(p.shopped)}. It is too old to cook.`, raw, old: true }];
    if (!p.date) return [{ text: `Cook or freeze the ${food(ing)} by ${dayInText(last)}.`, raw }];
    if (p.date > last) return [{ text: `Freeze the ${food(ing)} today, flat in a bag. You cook ${onDay(p.date)}, and it will not keep in the fridge until then.`, raw }];
    return today === p.shopped && keep <= 2 && p.date > today ? [{ text: `Keep the ${food(ing)} in the fridge, on the bottom shelf. Cook by ${weekday(last)}.` }] : [];
  })]);
}
/** The night before, and on the day. */
function fromFreezer(s: Saved, p: Planned, today: string): Job[] {
  const d = dish(p.recipe);
  const text = d && p.date && between(today, p.date) < 2 && thaw(s, d, p, today);
  return text ? [{ text }] : [];
}

/** An easy batch, a batch that teaches something new, and a fresh dish to look forward to. `kept` are the ones not being swapped. */
export function suggest(s: Saved, skip: string[] = [], kept: (Dish | undefined)[] = [], today = iso()) {
  const known = new Set(s.cooked.flatMap(c => dish(c.recipe)?.skills ?? []));
  const recent = new Set(s.cooked.filter(c => Date.now() - c.at < 10 * 864e5).map(c => c.recipe));
  const teaches = (d: Dish) => d.skills.find(k => !known.has(k));
  // Dishes that want a pan that isn't here come last.
  const hard = (d: Dish) => d.level + (bestMethod(d, s.tools) === d.methods[0] ? 0 : 10) + (recent.has(d.id) ? 20 : 0) + (skip.includes(d.id) ? 40 + skip.indexOf(d.id) : 0);
  const next = (...days: number[]) => Array.from({ length: 8 }, (_, i) => plus(today, i)).find(d => days.includes(noon(d).getDay()))!;
  const pick = (tag: string, but: Dish[], fits: (d: Dish) => boolean = () => true) => {
    const pool = recipes.filter(d => d.tag === tag && !but.includes(d)).toSorted((a, b) => hard(a) - hard(b));
    return pool.find(d => hard(d) < 20 && fits(d)) ?? pool[0];
  };
  const easy = kept[0] ?? pick('B', kept[1] ? [kept[1]] : []);
  const second = kept[1] ?? pick('B', [easy], d => !!teaches(d));
  const treat = kept[2] ?? pick('F', []);
  const skill = teaches(second);
  const [first, later] = [next(0), next(3)].toSorted();
  return [
    { dish: easy, date: first, why: minutes(easy, usual(easy, s)) > 150 ? 'Slow to cook, then it feeds you for days.' : 'An easy one that feeds you for days.' },
    { dish: second, date: later, why: skill ? `Teaches something new: ${skill[0].toLowerCase()}${skill.slice(1)}.` : 'A second batch, so the week is covered.' },
    { dish: treat, date: next(5, 6), why: 'Cooked fresh, to look forward to.' },
  ];
}

/** "Uses your spinach and eggs." Best match first. Staples already here count as in the house. */
export function matches(s: Saved, list: readonly Dish[]) {
  return list.map(d => {
    const c = usual(d, s, s.using);
    const needs = shopping(d, c).map(x => x.ing);
    const used = needs.filter(i => s.using.includes(i));
    const missing = needs.filter(i => !used.includes(i) && !(ingredients[i].kind === 'staple' && s.pantry[i] !== 'out' && s.pantry[i]));
    return { d, used, missing, total: needs.length };
  }).filter(m => m.used.length).toSorted((a, b) => b.used.length - a.used.length || a.missing.length - b.missing.length);
}
