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
const now2 = migrate(v1);
assert.deepEqual([now2.cooking, now2.tools, now2.salt], [v1.cooking, v1.tools, v1.salt], 'version 1 loads with nothing lost, and a timer that finished while away still there');
assert.deepEqual({ ...now2.cooked[0], id: undefined }, { ...v1.cooked[0], id: undefined }, 'a version 1 meal is kept');
assert.ok(now2.v === 2 && now2.cooked[0].id && now2.plan.length === 0, 'and gains what version 2 needs');
assert.deepEqual(migrate(now2), now2, 'version 2 loads unchanged');

const old = migrate({ ...v1, cooking: { ...cooking, at: now - 7 * 36e5 } });
assert.equal(old.cooking?.step, 'dry', 'a forgotten cook keeps its place');
assert.deepEqual([old.cooking?.away, old.cooking?.timers], [true, []], 'but waits quietly on the recipe page');

save({ cooking: { ...cooking, plan: 'p1' }, plan: [{ id: 'p1', date: '2027-01-03', recipe: 'x', servings: 2, method: 'oven' }], cooked: [{ id: 'old', recipe: 'x', at: 5, servings: 4, method: 'oven', left: 3 }] });
cook({ step: 'plate' });
const id = finish('F', { portions: 2, left: saved().cooked, frozen: [] });
assert.equal(saved().cooking, null);
const disk = JSON.parse(kept.get('byheart.data')!);
assert.equal(disk.cooked.at(-1).id, id, 'finishing is remembered');
assert.deepEqual([disk.plan, disk.cooked[0].left, disk.cooked[1].since], [[], 1, 5], 'the plan is cleared, leftovers are counted down, and they keep their first date');
console.log('Saved data passes.');
