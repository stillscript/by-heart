/** Shopping and planning: what counts as in the house, for how long, and what is suggested. */
import assert from 'node:assert/strict';
import { createServer } from 'vite';

globalThis.localStorage = { getItem: () => null, setItem: () => {} } as unknown as Storage;
// Dishes are gathered by Vite, so Vite loads them here too.
const vite = await createServer({ server: { middlewareMode: true }, logLevel: 'error' });
const { stocked, wants, reminders, missed, usual, suggest, trouble, leftovers, eatBy } = await vite.ssrLoadModule('/src/lib/plan.ts') as typeof import('../src/lib/plan.ts');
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
assert.equal(stocked([late], ['garlic'], '2027-01-10')[0].shopped, day, 'other shopping never makes old meat look fresh');
const hash = dish('chicken-potato-hash')!;
const batch = { id: 'b', recipe: 'chicken-thighs', at: +new Date(`${day}T18:00`), servings: 4 as const, method: 'fryer' as const, left: 2 };
const plan = (date: string) => ({ id: 'h', date, recipe: hash.id, servings: 1 as const, method: 'stove' as const });
const warned = (date: string) => trouble({ ...base, cooked: [batch] }, hash, plan(date), day);
assert.deepEqual([warned('2027-01-06'), !!warned('2027-01-08'), !!trouble(base, hash)], [undefined, true, true], 'a dinner from leftovers warns when they are gone or will be too old');
const fresher = { ...batch, id: 'b2', at: batch.at + 2 * 864e5, left: 3 };
assert.deepEqual(leftovers({ ...base, cooked: [batch, fresher] }, 'chicken-thighs', '2027-01-06').left.map(c => c.id), ['b', 'b2'], 'the oldest safe box goes first');
assert.deepEqual(leftovers({ ...base, cooked: [batch, fresher] }, 'chicken-thighs', '2027-01-08').left.map(c => c.id), ['b2'], 'and a spoiled one is never used');
const icy = { ...base, cooked: [{ ...batch, frozen: 1 }], plan: [plan('2027-01-09')] };
assert.match(reminders(icy, '2027-01-08')[0].text, /to the fridge tonight/, 'frozen portions are moved the night before');
assert.equal(trouble(icy, hash, plan('2027-01-09'), day), undefined);
const [grown] = stocked([{ ...bought, servings: 4, frozen: true }], ['shrimp'], '2027-01-04');
assert.deepEqual([grown.frozen, grown.shopped], [false, '2027-01-04'], 'fresh meat added to frozen gets its own date');
assert.equal(stocked([{ ...bought, servings: 4 }], ['shrimp'], '2027-01-04')[0].shopped, day, 'and added to fresh, the older date counts');
assert.equal(missed([bought], '2027-01-20').length, 1, 'a missed meal with raw food bought is not forgotten');
const rice = dish('fried-rice')!;
const again = { ...base, using: ['egg' as const], cooked: [{ id: 'r', recipe: 'fried-rice', at: 1, servings: 1 as const, method: 'stove' as const, picks: { protein: ['porkChop' as const] } }] };
assert.deepEqual([usual(rice, again).picks?.protein, usual(rice, again, again.using).picks?.protein], [['porkChop'], ['egg']], 'cooking again keeps the picks, and using things up changes them');
const ideas = suggest(base).map(x => x.dish);
const swapped = suggest(base, [ideas[0].id], [undefined, ideas[1], ideas[2]]).map(x => x.dish);
assert.deepEqual([swapped[0] === ideas[0], swapped[0] === ideas[1], swapped[1], swapped[2]], [false, false, ideas[1], ideas[2]], 'swapping one idea leaves the others alone');
// A shop-cooked chicken: cook ahead with it by the next day, eat it hot until the third, and its batch keeps one day less.
const bowls = { id: 'c', date: '2027-01-08', recipe: 'burrito-bowls', servings: 4 as const, method: 'stove' as const, shopped: '2027-01-04', bought: ['rotisserieChicken' as const] };
const bird = (today: string) => trouble({ ...base, plan: [bowls] }, dish('burrito-bowls')!, bowls, today);
assert.equal(bird('2027-01-05'), undefined);
assert.match(bird('2027-01-07')!, /pack nothing/);
assert.match(bird('2027-01-08')!, /Do not cook/);
assert.match(reminders({ ...base, plan: [bowls] }, '2027-01-06')[0].text, /too old to cook ahead/);
assert.match(reminders({ ...base, plan: [bowls] }, '2027-01-08')[0].text, /throw out/);
assert.equal(eatBy({ id: 'x', recipe: 'burrito-bowls', at: +new Date('2027-01-05T18:00'), servings: 4, method: 'stove', left: 2 }), '2027-01-07');
await vite.close();
console.log('Shopping and planning pass.');
