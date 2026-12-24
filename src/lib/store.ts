import { useSyncExternalStore } from 'react';
import type { IngredientId, Salt, Store } from '../data/ingredients.ts';
import type { ToolId } from '../data/kitchen.ts';
import type { Choice } from '../data/types.ts';

export interface RunningTimer { id: string; name: string; end: number; heat: number }
/** The step is saved by its id, so an app update that adds a step never moves your place. */
export interface Cooking extends Choice { recipe: string; step: string; /** When this step was opened */ at: number; started: number; timers: RunningTimer[]; counter?: boolean; away?: boolean; /** The planned meal this came from */ plan?: string; guest?: boolean }
/** One meal that was cooked. Every one is kept, with its own photo, note and numbers. */
export interface Cooked extends Choice {
  id: string; recipe: string; at: number;
  /** Portions still in the fridge, and in the freezer */
  left?: number; frozen?: number;
  /** When the food was first cooked, if this was made from leftovers. Eat-by days count from here. */
  since?: number;
  rating?: 'love' | 'good' | 'no'; note?: string; photo?: boolean;
  /** For Tally: portions packed, finished weight without the pot, and any number corrected by hand */
  portions?: number; weight?: number; fix?: Record<string, number | null>;
}
/** A meal on a day. An empty date means "soon". Without a recipe it is a plain note, such as eating out. */
export interface Planned extends Choice { id: string; date: string; recipe?: string; text?: string; guest?: boolean; /** Already in the house for this meal */ bought?: IngredientId[]; /** Grams of each when it was bought, in case the meal grows later */ got?: Partial<Record<IngredientId, number>>; /** Day it was shopped for */ shopped?: string; /** The raw meat or fish for it went in the freezer */ frozen?: boolean }
export type Owned = 'yes' | 'no';
export type Stock = 'have' | 'low' | 'out';

export interface Saved {
  /** Raise this when the shape changes, and add a step to `migrate`. Never drop a field without moving its data. */
  v: 2;
  cooking: Cooking | null;
  cooked: Cooked[];
  plan: Planned[];
  favorites: string[];
  pantry: Partial<Record<IngredientId, Stock>>;
  /** Items once moved to another store. No longer used, kept so nothing saved is dropped. */
  stores: Partial<Record<IngredientId, Store>>;
  /** Ticked off on this shop, and things typed in by hand */
  cart: string[];
  /** The day the first thing in the cart was ticked. Raw food counts its days from here. */
  cartDay?: string;
  extras: string[];
  /** Fresh things to use up */
  using: IngredientId[];
  tools: Partial<Record<ToolId, Owned>>;
  pots: { name: string; g: number }[];
  thermometer?: 'good' | 'off';
  salt: Salt;
  backup?: number;
  timerNoticeSeen?: boolean;
  useInBrowser?: boolean;
}

const KEY = 'byheart.data';
const fresh: Saved = { v: 2, cooking: null, cooked: [], plan: [], favorites: [], pantry: {}, stores: {}, cart: [], extras: [], using: [], tools: {}, pots: [], salt: 'diamond' };
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export function migrate(old: Partial<Omit<Saved, 'v' | 'cooked'>> & { v?: number; cooked?: (Omit<Cooked, 'id'> & { id?: string })[] }, now = Date.now()): Saved {
  // Version 1 had no id on a cooked meal.
  const cooked = (old.cooked ?? []).map((c, i): Cooked => ({ ...c, id: c.id ?? `v1-${c.at}-${i}` }));
  const data: Saved = { ...fresh, ...old, cooked, v: 2 };
  // A cook left open since yesterday waits on its page, without yesterday's timers ringing.
  if (data.cooking && now - data.cooking.at > 6 * 36e5) data.cooking = { ...data.cooking, away: true, timers: data.cooking.timers.filter(t => t.end > now) };
  return data;
}

function load(): Saved {
  const raw = localStorage.getItem(KEY);
  if (!raw) return fresh;
  try {
    return migrate(JSON.parse(raw));
  } catch {
    localStorage.setItem(`${KEY}.unreadable`, raw); // keep it, so it can be rescued
    return fresh;
  }
}

let state = load();
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => (listeners.add(fn), () => void listeners.delete(fn));

export const useSaved = () => useSyncExternalStore(subscribe, () => state);
export const saved = () => state;

export function save(patch: Partial<Saved>) {
  state = { ...state, ...patch };
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach(fn => fn());
}

export function cook(patch: Partial<Cooking>) {
  if (state.cooking) save({ cooking: { ...state.cooking, ...patch } });
}

/** Turns the cook into a remembered meal, and returns its id. `from` is the leftovers it can use, best first. */
export function finish(tag: 'B' | 'F', from?: { portions: number; left: Cooked[]; frozen: Cooked[] }): string | undefined {
  const { cooking, cooked, plan, using } = state;
  if (!cooking) return;
  const { recipe, servings, method, swaps, picks, guest } = cooking;
  const used = new Map<string, Cooked>();
  let need = from?.portions ?? 0;
  let since: number | undefined;
  for (const place of ['left', 'frozen'] as const) for (const c of from?.[place] ?? []) {
    const n = Math.min(need, c[place]!);
    if (!n) continue;
    need -= n;
    used.set(c.id, { ...(used.get(c.id) ?? c), [place]: c[place]! - n });
    // Frozen food took a night to thaw, so it starts a day old.
    since = Math.min(since ?? Infinity, place === 'left' ? c.since ?? c.at : Date.now() - 864e5);
  }
  // Opened from the recipe list instead of the plan, it still counts as today's meal.
  const planned = cooking.plan ?? plan.find(p => p.recipe === recipe && p.date === new Date().toLocaleDateString('sv'))?.id;
  const meal: Cooked = { id: newId(), recipe, at: Date.now(), servings, method, swaps, picks, left: tag === 'B' ? Math.max(0, servings - (guest ? 2 : 1)) : 0, since };
  save({
    cooking: null,
    plan: plan.filter(p => p.id !== planned),
    using: using.filter(i => !Object.values(picks ?? {}).flat().includes(i)),
    cooked: [...cooked.map(c => used.get(c.id) ?? c), meal],
  });
  return meal.id;
}

export const edit = <K extends 'cooked' | 'plan'>(list: K, id: string, patch: Partial<Saved[K][number]>) =>
  save({ [list]: state[list].map(x => (x.id === id ? { ...x, ...patch } : x)) } as Partial<Saved>);

export const toggle = <T>(list: T[], x: T) => (list.includes(x) ? list.filter(y => y !== x) : [...list, x]);
