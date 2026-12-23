/** Fails the build when recipe data breaks a rule the cook relies on. */
import { readdirSync, readFileSync } from 'node:fs';
import type { Recipe, Servings, Step } from '../src/data/types.ts';
import { at, stepsFor } from '../src/lib/recipe.ts';
import { ingredients } from '../src/data/ingredients.ts';
import { temps } from '../src/data/temps.ts';
import { tools } from '../src/data/kitchen.ts';

const dir = new URL('../src/data/recipes/', import.meta.url);
const errors: string[] = [];

for (const file of readdirSync(dir)) {
  const recipe = (await import(new URL(file, dir).href)).default as Recipe;
  const bad = (where: string, what: string) => errors.push(`${file} ${where}: ${what}`);
  const source = readFileSync(new URL(file, dir), 'utf8');
  if (/\d\s*°/.test(source)) bad('file', 'a temperature is typed out; use {temp:key} or heat.setF');
  for (const [, key] of source.matchAll(/\{temp:(\w+)\}/g)) if (!(key in temps)) bad('file', `unknown {temp:${key}}`);
  if (/—/.test(source)) bad('file', 'em dash in the copy');
  if (recipe.sources.length < 3) bad('sources', 'fewer than three');
  if (recipe.tag === 'B' && !recipe.reheat?.length) bad('reheat', 'a batch dish needs reheating steps');
  if (!recipe.plating.length) bad('plating', 'missing');

  for (const s of recipe.steps) {
    if (s.heat && !s.cue) bad(s.id, 'heat without a cue');
    if (!s.wrong || s.wrong.length < 2) bad(s.id, 'needs two or three likely problems');
    if (s.why && s.why.split(/\s+/).length >= 20) bad(s.id, 'why is 20 words or more');
    for (const t of [s.pan, ...(s.tools ?? [])]) if (t && !(t in tools)) bad(s.id, `unknown tool ${t}`);
  }

  for (const method of recipe.methods) for (const n of [1, 2, 4] as Servings[]) {
    const steps = stepsFor(recipe, method, n);
    const where = `${method} for ${n}`;
    const index = (test: (s: Step) => boolean) => steps.findIndex(test);
    const names = steps.flatMap(s => s.timers?.map(t => t.name) ?? []);
    for (const name of new Set(names)) if (!steps.some(s => at(s.text, n).includes(`${name} timer`))) bad(where, `no step says what to do when the ${name} timer rings`);
    if (index(s => s.kind === 'eat') !== index(s => s.kind === 'plate') + 1) bad(where, 'eating comes straight after plating');
    if (steps.filter(s => s.kind === 'taste').length < 2) bad(where, 'needs two taste steps');
    if (recipe.tag === 'B' && index(s => s.kind === 'pack') < 0) bad(where, 'needs a pack-away step');
    const oven = index(s => s.kind === 'preheat');
    if (steps.some(s => s.heat && at(s.heat, n).on === 'oven') && !(index(s => s.kind === 'empty-oven') < oven && index(s => s.kind === 'empty-oven') >= 0)) bad(where, 'must empty the oven before preheating');
    if (steps.some(s => s.uses?.some(u => u.ing.startsWith('chicken')))) {
      if (index(s => s.kind === 'wash') < 0) bad(where, 'raw poultry needs a wash step');
      if (!steps.some(s => s.check)) bad(where, 'poultry needs a thermometer check');
    }
    for (const s of steps) {
      const text = at(s.text, n);
      for (const [, kind, id] of text.matchAll(/\{(\w+):(\w+)\}/g)) {
        if (kind === 'timer' && !s.timers?.some(t => t.id === id)) bad(s.id, `unknown {${kind}:${id}}`);
      }
      if (text.length > 170) bad(s.id, `text is ${text.length} characters`);
      for (const u of s.uses ?? []) if (!(at(u.g, n) > 0) || !ingredients[u.ing]?.store) bad(s.id, `${u.ing} needs grams and a store`);
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Recipes pass.');
