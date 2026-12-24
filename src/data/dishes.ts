import type { Dish } from './types.ts';

/** Every file in the three folders. Adding a dish is adding a file. */
const files = import.meta.glob<Dish>('./{recipes,remixes,formulas}/*.ts', { eager: true, import: 'default' });
export const dishes = Object.values(files).toSorted((a, b) => a.level - b.level || a.name.localeCompare(b.name));
export const dish = (id?: string) => dishes.find(d => d.id === id);

export const isFormula = (d: Dish) => 'make' in d;
/** Whole recipes: not remixes, not formulas. */
export const recipes = dishes.filter(d => !d.from && !isFormula(d));
