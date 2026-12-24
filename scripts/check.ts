/** Fails the build when dish data breaks a rule the cook relies on. `node scripts/check.ts coconut` checks matching files only. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import type { Choice, Dish, Formula, Picks, Servings, Step } from '../src/data/types.ts';
import { at, firstPicks, nutrition, portionG, servingsOf, stepsFor } from '../src/lib/recipe.ts';
import { ingredients, type IngredientId } from '../src/data/ingredients.ts';
import { temps, type TempKey } from '../src/data/temps.ts';
import { tools } from '../src/data/kitchen.ts';

const only = process.argv[2] ?? '';
const errors: string[] = [];
const warnings: string[] = [];

const dishes: { file: string; source: string; dish: Dish }[] = [];
for (const folder of ['recipes', 'remixes', 'formulas']) {
  const dir = new URL(`../src/data/${folder}/`, import.meta.url);
  if (existsSync(dir)) for (const f of readdirSync(dir)) dishes.push({ file: `${folder}/${f}`, source: readFileSync(new URL(f, dir), 'utf8'), dish: (await import(new URL(f, dir).href)).default });
}
const find = (id: string) => dishes.find(d => d.dish.id === id)?.dish;
if (new Set(dishes.map(d => d.dish.id)).size < dishes.length) errors.push('two dishes share an id');

for (const [id, x] of Object.entries(ingredients)) if (x.n.length !== 9 || x.n.slice(0, 4).includes(null) || !x.store || !x.usda) errors.push(`ingredients ${id}: needs a store, a source, and calories, protein, carbs and fat`);

/** Raw foods, and the temperature that proves each one is cooked. */
const raw: Partial<Record<IngredientId, TempKey[]>> = {
  chickenThighs: ['poultry', 'thighs'], bonelessThighs: ['poultry', 'thighs'], chickenBreast: ['poultry'], wholeChicken: ['poultry', 'thighs'],
  groundBeef: ['ground'], italianSausage: ['ground'], ribeye: ['whole', 'steak'], porkChop: ['whole'], shortRibs: ['braise', 'whole'],
  salmon: ['fish'], shrimp: ['shellfish'], scallops: ['shellfish'], shavedBeef: ['whole'], rotisserieChicken: ['leftovers'], gyoza: ['poultry'], egg: ['eggs', 'eggDish'],
};
const poultry = ['chickenThighs', 'bonelessThighs', 'chickenBreast', 'wholeChicken'];
const acid = ['tomatoes', 'tomatoPaste', 'cherryTomatoes', 'lemon', 'lime', 'redWine', 'whiteWine', 'sherryVinegar'];
const mustStay = ['wash', 'empty-oven', 'preheat', 'pack'];

/** Every way a formula can be cooked, near enough: the first choices, each other choice on its own, and as many as allowed. */
function picksOf(f: Formula): Picks[] {
  const first = firstPicks(f);
  return [first, ...f.slots.flatMap(s => [...s.options.slice(1).map(o => ({ ...first, [s.id]: [o.ing] })), ...((s.max ?? 1) > 1 ? [{ ...first, [s.id]: s.options.slice(0, s.max).map(o => o.ing) }, { ...first, [s.id]: s.options.slice(-s.max!).map(o => o.ing) }] : [])])];
}

for (const { file, source, dish } of dishes) {
  if (!file.includes(only)) continue;
  const seen = new Set<string>();
  const bad = (where: string, what: string) => { const line = `${file} ${where}: ${what}`; if (!seen.has(line)) { seen.add(line); errors.push(line); } };
  if (/\d\s*°/.test(source)) bad('file', 'a temperature is typed out; use {temp:key} or heat.setF');
  if (/—/.test(source)) bad('file', 'em dash in the copy');
  for (const [all, kind, id] of source.matchAll(/\{(\w+):(\w+)\}/g)) {
    const field = kind === 'temp' ? 'safe' : kind;
    if (!['timer', 'set', 'day'].includes(kind) && !(temps[id as TempKey] as unknown as Record<string, string>)?.[field]) bad('file', `unknown ${all}`);
  }
  for (const line of source.split('\n')) for (const [, id] of line.matchAll(/\{(?:lower|pullLower):(\w+)\}/g)) if (!line.includes(`{temp:${id}}`)) bad('file', `{lower:${id}} needs {temp:${id}} beside it, in the same line`);
  if (dish.sources.length < (dish.from ? 1 : 3)) bad('sources', 'fewer than three');
  if (!['B', 'F'].includes(dish.tag)) bad('tag', 'must be B or F');
  if (!dish.skills.length || dish.skills.length > 3) bad('skills', 'one to three');
  if (dish.tag === 'B' && (!dish.reheat?.length || !dish.freeze)) bad('reheat', 'a batch dish needs reheating steps and freezing advice');
  if (dish.plating.length < 3) bad('plating', 'needs at least three short lines');
  if (dish.name.length > 45) bad('name', 'over 45 characters');
  if (dish.methods.includes('sear') && dish.methods.length < 2) bad('methods', 'sear needs a second method for someone without that pan');
  if (dish.from && !find(dish.from.recipe)) bad('from', `no dish called ${dish.from.recipe}`);

  const choices: Choice[] = [];
  for (const method of dish.methods) {
    if (!dish.scaleNote[method]) bad('scaleNote', `missing for ${method}`);
    for (const servings of servingsOf(dish)) {
      choices.push({ servings, method });
      for (const s of dish.swaps ?? []) choices.push({ servings, method, swaps: { [s.out]: s.in } });
      if ('make' in dish) for (const picks of picksOf(dish)) choices.push({ servings, method, picks });
    }
  }
  for (const c of choices) {
    const n: Servings = c.servings;
    const steps = stepsFor(dish, c);
    const where = [c.method, `for ${n}`, ...Object.values(c.swaps ?? {}), ...(c.picks ? [Object.values(c.picks).flat().join('+')] : [])].join(' ');
    const index = (test: (s: Step) => boolean) => steps.findIndex(test);
    const uses = steps.flatMap(s => s.uses ?? []);
    const used = new Set(uses.map(u => u.ing));

    if (new Set(steps.map(s => s.id)).size < steps.length) bad(where, 'two steps share an id');
    for (const w of dish.swaps ?? []) {
      if (!stepsFor(dish, { servings: n, method: c.method }).some(s => s.uses?.some(u => u.ing === w.out))) bad('swaps', `${w.out} is not in the dish`);
      for (const id of Object.keys(w.text ?? {})) if (!source.includes(`id: '${id}'`)) bad('swaps', `no step called ${id}`);
    }
    for (const mode of [false, true]) {
      const shown = stepsFor(dish, { ...c, short: mode });
      const names = shown.flatMap(s => s.timers?.map(t => t.name) ?? []);
      for (const name of new Set(names)) if (!shown.some(s => at(s.text, n).includes(`${name} timer`))) bad(where, `${mode ? 'short version: ' : ''}no step says what to do when the "${name} timer" rings`);
      for (const s of shown) {
        const text = at(s.text, n);
        if (typeof text !== 'string') { bad(s.id, `no text for ${n}`); continue; }
        // A swap keeps its full wording in the short version, so the change is never lost.
        const max = mode && !dish.swaps?.some(w => c.swaps?.[w.out] === w.in && w.text?.[s.id]) ? 120 : 170;
        if (text.length > max) bad(s.id, `${mode ? 'short ' : ''}text is ${text.length} characters, the limit is ${max}`);
        for (const [, id] of text.matchAll(/\{timer:(\w+)\}/g)) if (!s.timers?.some(t => t.id === id)) bad(s.id, `unknown {timer:${id}}`);
        for (const t of s.timers ?? []) if (!(at(t.min, n) > 0)) bad(s.id, `timer ${t.id} has no minutes for ${n}`);
      }
    }
    for (const s of steps) {
      const heat = s.heat && at(s.heat, n);
      if (at(s.short, n) === undefined) bad(s.id, 'needs a short version, or an empty one');
      if (at(s.short, n) === '' && (mustStay.includes(s.kind ?? '') || s.check || s.timers)) bad(s.id, 'cannot be skipped in the short version');
      if (heat && !s.cue) bad(s.id, 'heat without a cue');
      if (!s.wrong?.length || (heat && s.wrong.length < 2)) bad(s.id, 'needs likely problems: one, or two when there is heat');
      if (s.why && s.why.split(/\s+/).length >= 20) bad(s.id, 'why is 20 words or more');
      if (heat?.on === 'burner' && !s.pan) bad(s.id, 'a burner needs a pan');
      if (heat?.on === 'burner' && ['nonstick', 'skillet'].includes(s.pan ?? '') && ['medium-high', 'high'].includes(heat.level)) bad(s.id, 'nonstick never goes above medium');
      if (!(at(s.min, n) >= 0)) bad(s.id, `no minutes for ${n}`);
      for (const t of [s.pan, ...(s.tools ?? [])]) if (t && !(t in tools)) bad(s.id, `unknown tool ${t}`);
      for (const u of s.uses ?? []) if (!(at(u.g, n) > 0) || !ingredients[u.ing]) bad(s.id, `${u.ing} needs grams for ${n}`);
      if (s.pan === 'aluminumPot' && s.uses?.some(u => acid.includes(u.ing))) bad(s.id, 'acid in bare aluminum');
    }
    if (index(s => s.kind === 'eat') !== index(s => s.kind === 'plate') + 1 || index(s => s.kind === 'plate') < 0) bad(where, 'eating comes straight after plating');
    if (steps.filter(s => s.kind === 'taste').length < 2) bad(where, 'needs two taste steps');
    if (dish.tag === 'B' && index(s => s.kind === 'pack') < 0) bad(where, 'needs a pack-away step');
    // The day on the box has to be the day the app counts to.
    const label = steps.find(s => s.id === 'label');
    if (label && !at(label.text, n).includes(`{day:${dish.keeps ?? 3}}`)) bad('label', `must say {day:${dish.keeps ?? 3}}`);
    if (dish.tag === 'B' && used.has('rotisserieChicken') && dish.keeps !== 2) bad('keeps', 'chicken that was cooked in the shop is a day older, so keeps: 2');
    const empty = index(s => s.kind === 'empty-oven');
    if (steps.some(s => s.heat && at(s.heat, n).on === 'oven') && !(empty >= 0 && empty < index(s => s.kind === 'preheat'))) bad(where, 'must empty the oven before preheating');
    if (poultry.some(p => used.has(p as IngredientId)) && index(s => s.kind === 'wash') < 0) bad(where, 'raw poultry needs a wash step');
    for (const ing of used) if (raw[ing] && !steps.some(s => s.check && raw[ing]!.includes(s.check.temp))) bad(where, `${ing} needs a check of ${raw[ing]!.join(' or ')}`);
    if (dish.from && !steps.some(s => s.check?.temp === 'leftovers') && !/cold/i.test(dish.line)) bad(where, 'leftovers need a check, unless the line says it is eaten cold');
    if (uses.some(u => raw[u.ing] === undefined && (u.eaten ?? 1) > 1)) bad(where, 'eaten is a share, up to 1');

    const per = nutrition(dish, c, find);
    const g = portionG(dish, c);
    if (!(g > 0)) bad(where, 'needs cookedG');
    else if (!c.swaps && !c.picks) {
      if (per.kcal! < 300 || per.kcal! > 1100) warnings.push(`${file} ${where}: ${Math.round(per.kcal!)} kcal a portion, is that right?`);
      if (per.sodium! > 1600) warnings.push(`${file} ${where}: ${Math.round(per.sodium!)} mg sodium a portion, is that right?`);
      if (only) console.log(`${where}: ${g} g`, Object.entries(per).map(([k, v]) => `${k} ${v === null ? '?' : Math.round(v)}`).join(', '), `| ${steps.reduce((t, s) => t + at(s.min, n), 0)} min over ${steps.length} steps`);
    }
  }
}

if (warnings.length) console.log(warnings.join('\n'));
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`${dishes.length} dishes pass.`);
