import { useState } from 'react';
import { edit, save, saved, useSaved, type Planned, type Saved } from '../lib/store.ts';

let told = { text: '', undo: () => {}, until: 0 };
/** Says what a tap just did, for a few seconds, with a way back. Call it before saving the change. */
export const tell = (text: string, undo: () => void) => { told = { text, undo, until: Date.now() + 8000 }; };

/** Changes one meal, and can put back exactly what it changed. */
export function change<K extends 'cooked' | 'plan'>(list: K, item: Saved[K][number], patch: Partial<Saved[K][number]>, text: string) {
  const was = Object.fromEntries(Object.keys(patch).map(k => [k, item[k as keyof typeof item]])) as typeof patch;
  tell(text, () => edit(list, item.id, was));
  edit(list, item.id, patch);
}

/** Takes a meal off the plan. */
export function unplan(p: Planned, name: string) {
  tell(`${name} is off the plan`, () => save({ plan: [...saved().plan, p] }));
  save({ plan: saved().plan.filter(x => x.id !== p.id) });
}

export function Told() {
  useSaved();
  const [, again] = useState(0);
  const { text, undo, until } = told;
  if (Date.now() >= until) return null;
  setTimeout(() => again(until), until - Date.now());
  return <p className="told" role="status"><span>{text}</span><button onClick={() => { told.until = 0; undo(); }}>Undo</button></p>;
}
