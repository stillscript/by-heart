import { useSyncExternalStore } from 'react';
import type { Salt } from '../data/ingredients.ts';
import type { ToolId } from '../data/kitchen.ts';
import type { Method, Servings } from '../data/types.ts';

export interface RunningTimer { id: string; name: string; end: number; heat: number }
/** The step is saved by its id, so an app update that adds a step never moves your place. */
export interface Cooking { recipe: string; step: string; /** When this step was opened */ at: number; started: number; servings: Servings; method: Method; timers: RunningTimer[]; counter?: boolean; away?: boolean }
export interface Cooked { recipe: string; at: number; servings: Servings; method: Method }
export type Owned = 'yes' | 'no';

export interface Saved {
  /** Raise this when the shape changes, and add a step to `migrate`. Never drop a field without moving its data. */
  v: 1;
  cooking: Cooking | null;
  cooked: Cooked[];
  tools: Partial<Record<ToolId, Owned>>;
  salt: Salt;
  timerNoticeSeen?: boolean;
  useInBrowser?: boolean;
}

const KEY = 'byheart.data';
const fresh: Saved = { v: 1, cooking: null, cooked: [], tools: {}, salt: 'diamond' };

export function migrate(old: Partial<Saved>, now = Date.now()): Saved {
  const data = { ...fresh, ...old, v: 1 as const };
  // A cook left open since yesterday waits on the recipe page, without yesterday's timers ringing.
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

export function finish() {
  const { cooking, cooked } = state;
  if (cooking) save({ cooking: null, cooked: [...cooked, { recipe: cooking.recipe, at: Date.now(), servings: cooking.servings, method: cooking.method }] });
}
