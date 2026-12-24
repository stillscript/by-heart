/** Shopping and planning: what counts as in the house, for how long, and what is suggested. */
import assert from 'node:assert/strict';
import { createServer } from 'vite';

globalThis.localStorage = { getItem: () => null, setItem: () => {} } as unknown as Storage;
// Dishes are gathered by Vite, so Vite loads them here too.
const vite = await createServer({ server: { middlewareMode: true }, logLevel: 'error' });
const { stocked, wants, reminders, missed, usual, suggest } = await vite.ssrLoadModule('/src/lib/plan.ts') as typeof import('../src/lib/plan.ts');
const { dish } = await vite.ssrLoadModule('/src/data/dishes.ts') as typeof import('../src/data/dishes.ts');
const { migrate } = await vite.ssrLoadModule('/src/lib/store.ts') as typeof import('../src/lib/store.ts');

const meal = { id: 'm', date: '2027-01-04', recipe: 'garlic-shrimp', servings: 1 as const, method: 'stove' as const };
const base = migrate({});
const day = '2027-01-03';
const all = wants({ ...base, plan: [meal] }, day).map(w => w.ing);
const [bought] = stocked([meal], all, day);
const left = (p: typeof bought, on = day) => wants({ ...base, plan: [p] }, on).filter(w => !w.have);
assert.deepEqual(left(bought), [], 'after shopping there is nothing left to buy');
const more = left({ ...bought, servings: 4 }).find(w => w.ing === 'shrimp')!;
const total = wants({ ...base, plan: [{ ...meal, servings: 4 }] }, day).find(w => w.ing === 'shrimp')!;
assert.ok(more.g > 0 && more.g < total.g, 'a bigger meal needs only the extra');
const [late] = missed([bought], '2027-01-10');
assert.deepEqual(left(late, '2027-01-10').map(w => w.ing), ['shrimp'], 'week-old raw shrimp has to be bought again');
assert.match(reminders({ ...base, plan: [late] }, '2027-01-10')[0].text, /too old/, 'and the week says so');
assert.deepEqual(left({ ...late, frozen: true }, '2027-01-10'), [], 'unless it was frozen');
const rice = dish('fried-rice')!;
const again = { ...base, using: ['egg' as const], cooked: [{ id: 'r', recipe: 'fried-rice', at: 1, servings: 1 as const, method: 'stove' as const, picks: { protein: ['porkChop' as const] } }] };
assert.deepEqual([usual(rice, again).picks?.protein, usual(rice, again, again.using).picks?.protein], [['porkChop'], ['egg']], 'cooking again keeps the picks, and using things up changes them');
const ideas = suggest(base).map(x => x.dish);
const swapped = suggest(base, [ideas[0].id], [undefined, ideas[1], ideas[2]]).map(x => x.dish);
assert.deepEqual([swapped[0] === ideas[0], swapped[0] === ideas[1], swapped[1], swapped[2]], [false, false, ideas[1], ideas[2]], 'swapping one idea leaves the others alone');
await vite.close();
console.log('Shopping and planning pass.');
