/** An update must never lose saved data. Add a case here for every shape that was ever released. */
import assert from 'node:assert/strict';

const kept = new Map<string, string>();
globalThis.localStorage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) } as Storage;
kept.set('byheart.data', '{not json');
const { migrate, saved, cook, finish, save } = await import('../src/lib/store.ts');

assert.equal(kept.get('byheart.data.unreadable'), '{not json', 'unreadable data is set aside, not thrown away');
assert.deepEqual(saved().cooked, []);

const now = Date.now();
const timer = { id: 'a', name: 'A', heat: 4 };
const cooking = { recipe: 'x', step: 'dry', at: now - 60000, started: now - 9e5, servings: 2 as const, method: 'oven' as const, timers: [{ ...timer, end: now - 1000 }] };
const v1 = { v: 1 as const, cooking, cooked: [{ recipe: 'x', at: 1, servings: 2 as const, method: 'oven' as const }], tools: { castIron: 'yes' as const }, salt: 'morton' as const };
assert.deepEqual(migrate(v1), v1, 'version 1 loads unchanged, with a timer that finished while away still there');

const old = migrate({ ...v1, cooking: { ...cooking, at: now - 7 * 36e5 } });
assert.equal(old.cooking?.step, 'dry', 'a forgotten cook keeps its place');
assert.deepEqual([old.cooking?.away, old.cooking?.timers], [true, []], 'but waits quietly on the recipe page');

save({ cooking });
cook({ step: 'plate' });
finish();
assert.equal(saved().cooking, null);
assert.equal(JSON.parse(kept.get('byheart.data')!).cooked.length, 1, 'finishing is remembered');
console.log('Saved data passes.');
