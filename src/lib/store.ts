import { useSyncExternalStore } from 'react';
import type { Method, Servings } from '../data/types.ts';

export interface RunningTimer { id: string; name: string; end: number; heat: number }
export interface Cooking { recipe: string; step: number; servings: Servings; method: Method; timers: RunningTimer[]; counter?: boolean }
export interface Saved { v: 1; cooking: Cooking | null }

const KEY = 'byheart.data';
const empty: Saved = { v: 1, cooking: null };

function load(): Saved {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return empty;
  }
}

let state = load();
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => (listeners.add(fn), () => void listeners.delete(fn));

export const useSaved = () => useSyncExternalStore(subscribe, () => state);

export function save(patch: Partial<Saved>) {
  state = { ...state, ...patch };
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach(fn => fn());
}

export function cook(patch: Partial<Cooking>) {
  if (state.cooking) save({ cooking: { ...state.cooking, ...patch } });
}
