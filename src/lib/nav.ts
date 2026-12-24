import { useLayoutEffect, useSyncExternalStore } from 'react';
import type { Choice, Dish } from '../data/types.ts';
import { stepsFor } from './recipe.ts';
import { cook, save, saved, type Planned } from './store.ts';

/** Places are plain links such as #/dish/shakshuka, so swiping back works everywhere. */
const places = new Map<string, number>();
let moved = 0;
const here = () => location.hash || '#/week';
const listen = (fn: () => void) => (addEventListener('hashchange', fn), () => removeEventListener('hashchange', fn));

export function useRoute() {
  const hash = useSyncExternalStore(listen, here);
  // Each place keeps how far it was scrolled.
  useLayoutEffect(() => {
    scrollTo(0, places.get(hash) ?? 0);
    const note = () => void places.set(hash, scrollY);
    addEventListener('scroll', note);
    return () => removeEventListener('scroll', note);
  }, [hash]);
  return hash.slice(2).split('/').map(decodeURIComponent);
}

/** Going somewhere new starts at its top. */
export const go = (to: string, instead = false) => {
  places.delete(to);
  if (instead) location.replace(to);
  else location.hash = to;
};
export const back = (home: string) => (moved ? history.back() : location.replace(home));

export function begin(d: Dish, c: Choice, p?: Planned) {
  const { servings, method, swaps, picks, short } = c;
  save({ cooking: { recipe: d.id, step: stepsFor(d, c)[0].id, at: Date.now(), started: Date.now(), servings, method, swaps, picks, short, timers: [], plan: p?.id, guest: p?.guest } });
  go('#/cook');
}

/** Leaving cook mode by swiping back keeps the step and timers, the same as its close button. */
export function startNav() {
  addEventListener('hashchange', () => {
    moved++;
    if (saved().cooking) cook({ away: here() !== '#/cook' });
  });
  addEventListener('click', e => {
    const to = (e.target as Element).closest('a')?.getAttribute('href');
    if (to?.startsWith('#/') && to.split('/').length > 2) places.delete(to);
  });
  const c = saved().cooking;
  if (c && !c.away && here() !== '#/cook') location.replace('#/cook');
  if (!c && here() === '#/cook') location.replace('#/week');
}
