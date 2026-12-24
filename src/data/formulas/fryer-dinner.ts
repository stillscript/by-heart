import type { IngredientId } from '../ingredients.ts';
import type { TempKey } from '../temps.ts';
import type { Formula, Heat, Picks, Problem, Step, Use } from '../types.ts';

interface Protein {
  name: string; it: 'it' | 'them'; timer: string; g: number; cut: string; setF: number; min: { 1: number; 2: number };
  prep: string; quick: string; /** Left out when it should not be touched. */ halfway?: string; probe?: { temp: TempKey; probe: string }; done: string; more: number;
  oil: number; salt: number; wash?: string; cue: string; wrong: Problem; rest?: true;
}
const PROTEIN = {
  bonelessThighs: {
    name: 'chicken', it: 'it', timer: 'Chicken', g: 150, cut: 'whole thighs, patted dry', setF: 400, min: { 1: 14, 2: 15 }, oil: 2.25, salt: 1.4,
    prep: 'Pat the chicken dry. Do not rinse it. Rub the spice oil on both sides.', quick: 'Dry the chicken, rub with the spice oil.', halfway: 'turn the chicken over',
    probe: { temp: 'thighs', probe: 'In from the side, into the thickest part of every thigh.' }, done: 'probe every thigh for {temp:thighs}', more: 3,
    wash: 'board, bowls, counter, faucet, handles and phone', cue: 'Deep brown edges, and the juice sizzles in the drawer.', wrong: { sign: 'The thighs are folded up', fix: 'Open them out flat, so they are one even thickness.' },
  },
  chickenBreast: {
    name: 'chicken', it: 'it', timer: 'Chicken', g: 160, cut: 'pressed to an even ¾ inch', setF: 400, min: { 1: 11, 2: 12 }, oil: 4.5, salt: 1.4,
    prep: 'Pat the chicken dry, do not rinse it. Press the thick end down to ¾ inch. Rub on the spice oil.', quick: 'Dry the chicken, press it to ¾ inch, rub with the spice oil.', halfway: 'turn the chicken over',
    probe: { temp: 'poultry', probe: 'In from the side, into the thickest part of every piece.' }, done: 'probe every piece for {temp:poultry}', more: 2,
    wash: 'board, knife, bowls, counter, faucet, handles and phone', cue: 'Golden outside, and it springs back when pressed.', wrong: { sign: 'The breast is huge', fix: 'Lay it flat and cut it in half through the side, like opening a book. Thin pieces cook evenly.' },
  },
  salmon: {
    name: 'salmon', it: 'it', timer: 'Salmon', g: 170, cut: '1 fillet each, skin on', setF: 400, min: { 1: 8, 2: 9 }, oil: 2.25, salt: 1.4,
    prep: 'Pat the salmon dry. Rub the spice oil over the top and sides. The skin goes down.', quick: 'Dry the salmon, spice oil on top. Skin down.',
    probe: { temp: 'fish', probe: 'Into the thickest part, from the side, without touching the skin.' }, done: '', more: 2,
    wash: 'board, bowls, counter and faucet', cue: 'The top is browned, and the fish separates into flakes when you press it.', wrong: { sign: 'You feel a bone', fix: 'Pull it out with your fingertips or clean tweezers, in the direction it points.' },
  },
  porkChop: {
    name: 'pork', it: 'it', timer: 'Pork', g: 170, cut: '1 chop each, about 1 inch thick', setF: 400, min: { 1: 11, 2: 12 }, oil: 4.5, salt: 1.4,
    prep: 'Pat the pork dry. Rub the spice oil all over, the edges too.', quick: 'Dry the pork, rub with the spice oil.', halfway: 'turn the pork over', rest: true,
    probe: { temp: 'whole', probe: 'In from the side, to the middle of every chop. Then it rests 3 minutes.' }, done: 'probe every chop for {temp:whole}', more: 2,
    wash: 'board, bowls, counter and faucet', cue: 'Browned on top, and firm but springy when pressed.', wrong: { sign: 'The chop is much thinner than 1 inch', fix: 'Start checking it 4 minutes sooner. Thin chops dry out fast.' },
  },
  italianSausage: {
    name: 'sausages', it: 'them', timer: 'Sausage', g: 165, cut: 'links cut in half across', setF: 380, min: { 1: 14, 2: 15 }, oil: 0, salt: 0,
    prep: 'Cut each sausage link in half across. Rub the pieces with the spices.', quick: 'Halve the sausages across, rub with the spices.', halfway: 'turn the sausages over',
    probe: { temp: 'ground', probe: 'Into the cut end, along the middle of every piece.' }, done: 'probe every piece for {temp:ground}', more: 2,
    wash: 'board, knife, bowls, counter and faucet', cue: 'Brown all round, with fat bubbling in the drawer.', wrong: { sign: 'The filling squeezes out', fix: 'Push it back in and carry on. Use a sharp knife and one firm cut.' },
  },
  tofu: {
    name: 'tofu', it: 'it', timer: 'Tofu', g: 200, cut: 'half a block each, 1 inch cubes', setF: 400, min: { 1: 15, 2: 17 }, oil: 6.75, salt: 1.4,
    prep: 'Press the tofu dry and cut into 1 inch cubes. Toss with the oil and spices, then the cornstarch.', quick: 'Dry the tofu, 1 inch cubes. Oil, spices, then cornstarch.', halfway: 'shake the tofu',
    done: 'the cubes should be gold', more: 3, cue: 'Gold corners, and they rattle when you shake the drawer.', wrong: { sign: 'The coating is pasty', fix: 'The tofu was wet. Blot it and dust on another teaspoon of cornstarch.' },
  },
} satisfies Partial<Record<IngredientId, Protein>>;

interface Veg { name: string; g: number; cut: string; prep: string; min: number; note?: string }
const VEG = {
  broccoli: { name: 'broccoli', g: 200, cut: '1½ inch florets', prep: 'Cut the broccoli into 1½ inch florets.', min: 8 },
  redPepper: { name: 'peppers', g: 200, cut: '1 inch strips', prep: 'Cut the peppers into 1 inch strips.', min: 10 },
  zucchini: { name: 'zucchini', g: 200, cut: '¾ inch half moons', prep: 'Halve the zucchini the long way, slice ¾ inch thick.', min: 10 },
  mushrooms: { name: 'mushrooms', g: 200, cut: 'halved', prep: 'Wipe the mushrooms and cut in half.', min: 10 },
  carrot: { name: 'carrots', g: 180, cut: '½ inch sticks', prep: 'Peel the carrots and cut into ½ inch sticks.', min: 14 },
  cabbage: { name: 'cabbage', g: 200, cut: '1 inch squares', prep: 'Cut the cabbage into 1 inch squares.', min: 10, note: 'The edges char and turn sweet.' },
  cherryTomatoes: { name: 'tomatoes', g: 180, cut: 'whole', prep: 'Leave the tomatoes whole.', min: 5, note: 'They burst into a sauce of their own.' },
  asparagus: { name: 'asparagus', g: 180, cut: 'tough ends snapped off', prep: 'Snap the tough ends off the asparagus.', min: 8 },
  greenBeans: { name: 'green beans', g: 180, cut: 'whole', prep: 'Rinse the green beans and dry them well.', min: 10 },
  cauliflower: { name: 'cauliflower', g: 200, cut: '1½ inch florets', prep: 'Cut the cauliflower into 1½ inch florets.', min: 13 },
  brusselsSprouts: { name: 'sprouts', g: 200, cut: 'halved', prep: 'Trim the sprouts and cut in half.', min: 13 },
  sweetPotato: { name: 'sweet potato', g: 200, cut: '¾ inch cubes', prep: 'Cut the sweet potato into ¾ inch cubes, skin on.', min: 16, note: 'Makes it a bigger meal.' },
} satisfies Partial<Record<IngredientId, Veg>>;

const juice: Use = { ing: 'lemon', g: 45, cut: 'squeezed', eaten: 0.35 };
const SAUCE = {
  greekYogurt: { name: 'lemon yogurt', mix: 'Stir the yogurt, lemon juice, garlic powder and salt', uses: [{ ing: 'greekYogurt', g: 60 }, juice, { ing: 'garlicPowder', g: 0.4 }, { ing: 'kosherSalt', g: 0.35 }], good: 'tangy, salty and cool', thin: 'a teaspoon of water' },
  dijon: { name: 'honey mustard', mix: 'Stir the mustard, honey, oil and vinegar', uses: [{ ing: 'dijon', g: 10 }, { ing: 'honey', g: 7 }, { ing: 'oliveOil', g: 9 }, { ing: 'sherryVinegar', g: 5 }], good: 'sharp first, then sweet', thin: 'a few drops of vinegar' },
  tahini: { name: 'tahini sauce', mix: 'Stir the tahini, lemon juice, salt and 1 tbsp of water a person', uses: [{ ing: 'tahini', g: 20 }, juice, { ing: 'kosherSalt', g: 0.35 }], good: 'nutty, lemony and well salted', thin: 'a teaspoon of water' },
  chiliCrisp: { name: 'chili sauce', mix: 'Stir the chili crisp, soy sauce, honey and vinegar', uses: [{ ing: 'chiliCrisp', g: 10 }, { ing: 'soySauce', g: 6 }, { ing: 'honey', g: 3.5 }, { ing: 'sherryVinegar', g: 5 }], good: 'hot, salty and a little sweet', thin: 'a teaspoon of water' },
  parsley: { name: 'herb sauce', mix: 'Chop the parsley very finely. Stir it with the oil, lemon juice and salt', uses: [{ ing: 'parsley', g: 10, cut: 'very finely chopped' }, { ing: 'oliveOil', g: 11.25 }, juice, { ing: 'kosherSalt', g: 0.35 }], good: 'green, sharp and well salted', thin: 'a teaspoon of oil' },
  cilantro: { name: 'herb sauce', mix: 'Chop the cilantro very finely. Stir it with the oil, lime juice and salt', uses: [{ ing: 'cilantro', g: 10, cut: 'very finely chopped' }, { ing: 'oliveOil', g: 11.25 }, { ing: 'lime', g: 35, cut: 'squeezed', eaten: 0.35 }, { ing: 'kosherSalt', g: 0.35 }], good: 'green, sharp and well salted', thin: 'a teaspoon of oil' },
} satisfies Partial<Record<IngredientId, { name: string; mix: string; uses: Use[]; good: string; thin: string }>>;

const join = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const pick = <T extends string>(picks: Picks, slot: string, first: T) => (picks[slot]?.length ? picks[slot] : [first]) as [T, ...T[]];
const by = (g: number) => ({ 1: g, 2: g * 2 });
const forBoth = (uses: Use[]): Use[] => uses.map(u => ({ ...u, g: by(u.g as number) }));
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

function make(picks: Picks) {
  const pid = pick<keyof typeof PROTEIN>(picks, 'protein', 'bonelessThighs')[0];
  const p: Protein = PROTEIN[pid];
  // Raw hands never reach for the bottle, so the oil goes in with the spices.
  const early = !!p.wash && p.oil > 0;
  const ids = pick<keyof typeof VEG>(picks, 'vegetables', 'broccoli');
  const share = ids.length > 1 ? 0.5 : 1;
  const veg = ids.map(ing => ({ ing, ...(VEG[ing] as Veg) })).map(v => ({ ...v, g: v.g * share })).sort((a, b) => b.min - a.min);
  const names = join(veg.map(v => v.name));
  const sid = pick<keyof typeof SAUCE>(picks, 'sauce', 'greekYogurt')[0];
  const sauce = SAUCE[sid];
  const pBox = { food: cap(p.name), setF: p.setF };
  const vBox = { food: cap(names), setF: 390 };
  /** Two minutes apart is close enough to go in together. */
  const [slow, quick] = veg.length > 1 && veg[0].min - veg[1].min > 2 ? [[veg[0]], [veg[1]]] : [veg, []];

  /** The two drawers finish together, so the order of the steps depends on which food is slower. */
  function cooking(n: 1 | 2): Step[] {
    const total = Math.max(p.min[n], veg[0].min + (n - 1) * 2);
    const pAt = total - p.min[n];
    const vAt = total - veg[0].min - (n - 1) * 2;
    const gap = Math.abs(pAt - vAt);
    const together = gap < 1;
    const first = together ? 'both' : pAt === 0 ? 'protein' : 'veg';
    const vegMin = total - vAt;
    const pTimer = { id: 'protein', name: p.timer, min: p.min[n] };
    const vTimer = { id: 'veg', name: 'Vegetables', min: vegMin };
    const later = quick.length ? [{ id: 'second', name: `Add ${quick[0].name}`, min: vegMin - quick[0].min - (n - 1) }] : [];
    const turn = { id: 'turn', name: p.halfway && pid !== 'tofu' ? 'Turn' : 'Shake', min: Math.round(p.min[n] / 2) };
    /** The vegetables are in by then, so they can be shaken too. */
    const shake = pAt + turn.min > vAt;
    const midway = p.halfway || shake ? [turn] : [];
    const running = (at: number): Heat => ({ on: 'fryer', ...(at >= pAt ? { left: pBox } : {}), ...(at >= vAt ? { right: { ...vBox, food: later.length && at < vAt + later[0].min ? cap(slow[0].name) : vBox.food } } : {}) });
    const base: Pick<Step, 'hands' | 'pan' | 'tools' | 'servings'> = { hands: 'on', pan: 'fryer', tools: ['mitts', 'trivet'], servings: [n] };
    const loadWrong: Problem[] = [
      { sign: 'The drawer is more than half full', fix: 'Take some out so air can move. Cook the rest after, while you eat.' },
      { sign: 'The other drawer stopped', fix: 'Some models pause when you change a setting. Press start again and check that both are running.' },
    ];
    const events: { at: number; step: Step }[] = [];
    const startText = { protein: `slide the left drawer in, {timer:protein}`, veg: `spread the ${join(slow.map(v => v.name))} in the right drawer, {timer:veg}` };
    events.push({ at: 0, step: {
      ...base, id: `start-${n}`, part: 'Air fryer', min: 1,
      short: together ? 'Both drawers in: left {timer:protein}, right {timer:veg}.' : `${first === 'protein' ? 'Left drawer in, {timer:protein}' : `${cap(join(slow.map(v => v.name)))} in the right drawer, {timer:veg}`}. The rest waits.`,
      text: together ? `With clean hands, ${startText.protein}.\nThen ${startText.veg}.` : `With clean hands, ${startText[first === 'veg' ? 'veg' : 'protein']}.\nThe ${first === 'protein' ? names : p.name} can wait for the next timer.`,
      heat: running(0), cue: 'The fan starts at once, and you hear a sizzle within 3 minutes.',
      timers: [...(first !== 'veg' ? [pTimer, ...midway] : []), ...(first !== 'protein' ? [vTimer, ...later] : []), ...(together ? [] : [{ id: 'other', name: first === 'protein' ? 'Add vegetables' : `Add ${p.name}`, min: gap }])],
      why: together ? 'They need the same time, so they start together.' : 'The slower one starts first, so both are hot at the same moment.', wrong: loadWrong,
    } });
    if (!together) events.push({ at: gap, step: {
      ...base, id: `second-${n}`, part: 'Air fryer', min: 1,
      short: first === 'protein' ? `Add vegetables timer: ${join(slow.map(v => v.name))} in the right drawer, {timer:veg}.` : `Add ${p.name} timer: left drawer in, {timer:protein}.`,
      text: first === 'protein' ? `Add vegetables timer rings: ${startText.veg}.` : `Add ${p.name} timer rings: ${startText.protein}.`,
      heat: running(gap), cue: 'Both drawers are running, and both numbers are counting down.',
      timers: first === 'protein' ? [vTimer, ...later] : [pTimer, ...midway], why: 'From here on both drawers end together.', wrong: loadWrong,
    } });
    if (later.length) events.push({ at: vAt + later[0].min, step: {
      ...base, id: `later-${n}`, part: 'Vegetables', min: 1,
      short: `Add ${quick[0].name} timer: into the right drawer, shake.`,
      text: `Add ${quick[0].name} timer rings: put the ${quick[0].name} in the right drawer with the ${slow[0].name}. Shake it and slide it back.`,
      heat: running(vAt + later[0].min), cue: `The ${slow[0].name} already ${slow[0].name.endsWith('s') && slow[0].name !== 'asparagus' ? 'have' : 'has'} color at the edges.`,
      why: 'Soft vegetables burn in the time hard ones need.', wrong: loadWrong,
    } });
    if (midway.length) events.push({ at: pAt + turn.min, step: {
      ...base, id: `turn-${n}`, part: 'Air fryer', min: 1, tools: ['mitts', 'trivet', ...(turn.name === 'Turn' ? ['tongs' as const] : [])],
      short: `${turn.name} timer: ${[p.halfway, shake && 'shake the vegetables', turn.name === 'Turn' && 'wash the tongs'].filter(Boolean).join(', ')}.`,
      text: `${turn.name} timer rings: ${p.halfway ? `${p.halfway}.${shake ? '\nShake the right drawer hard.' : ''}` : `shake the right drawer hard. Leave the ${p.name} alone.`}${turn.name === 'Turn' ? '\nWash the tongs, they touched raw meat.' : ''}`,
      heat: running(pAt + turn.min), cue: 'The side facing up has started to brown.', why: 'The hot air comes from above, so the top always browns first.',
      wrong: [
        { sign: 'It sticks', fix: 'Give it 1 more minute, then lift from underneath. It lets go once it browns.' },
        { sign: 'Smoke', fix: 'Pause it. With mitts on, tip any fat into a heatproof bowl, then carry on.' },
      ],
    } });
    events.sort((a, b) => a.at - b.at);

    // The sauce fits in the longest quiet stretch.
    const quiet = events.map((e, i) => (events[i + 1]?.at ?? total) - e.at);
    const best = quiet.indexOf(Math.max(...quiet));
    return events.flatMap((e, i) => {
      const spare = Math.max(1, Math.round(quiet[i]));
      if (i !== best) return [{ ...e.step, min: spare }];
      return [e.step, {
        id: `sauce-${n}`, part: 'Sauce', hands: 'on', min: 2, servings: [n], tools: ['smallBowl', 'spoons', ...(['parsley', 'cilantro'].includes(sid) ? ['board' as const, 'chefKnife' as const] : [])],
        short: `Mix the ${sauce.name}.`, text: `${sauce.mix} in a clean small bowl.`,
        uses: forBoth(sauce.uses), why: 'It needs no cooking, so it gets made while the drawers do the work.',
        wrong: [{ sign: 'It is too thick to drizzle', fix: `Stir in ${sauce.thin} at a time.` }],
      } satisfies Step, {
        id: `taste-sauce-${n}`, part: 'Sauce', hands: 'on', min: Math.max(1, spare - 3), servings: [n], kind: 'taste',
        short: `Taste the sauce: ${sauce.good}. Set the table.`, text: `Taste the sauce with a clean spoon. It should be ${sauce.good}.\nThen set out clean plates and tongs.`,
        why: 'It has to season everything on the plate, so it should taste a little strong.',
        wrong: [{ sign: 'Flat', fix: 'Add a small pinch of salt, stir and taste again.' }, { sign: 'Harsh', fix: 'Stir in a little honey or a little more oil.' }],
      } satisfies Step];
    });
  }

  const steps: Step[] = [
    {
      id: 'veg', part: 'Vegetables', hands: 'on', min: { 1: 2 + veg.length, 2: 3 + veg.length * 2 }, tools: ['board', 'chefKnife', 'bowl'],
      short: `Get the ${names} ready. Oil and salt.${quick.length ? ` Keep the ${quick[0].name} apart.` : ''}`,
      text: `${veg.map(v => v.prep).join(' ')}\nToss with the oil and salt.${quick.length ? ` Keep the ${quick[0].name} to one side.` : ''}`,
      uses: [...veg.map(v => ({ ing: v.ing, g: by(v.g), cut: v.cut })), { ing: 'oliveOil', g: by(6.75) }, { ing: 'kosherSalt', g: by(0.7) }],
      why: 'Vegetables first, on a clean board. Raw meat comes after.',
      wrong: [{ sign: 'They are wet from rinsing', fix: 'Dry them with a towel before the oil. Wet vegetables steam and stay pale.' }],
    },
    {
      id: 'spice', part: 'Spices', hands: 'on', min: 1, pan: 'fryer', tools: ['smallBowl', 'spoons', 'trivet'],
      short: `Mix the spices${early ? ' and oil' : ''}. Put the left drawer on the trivet, air fryer off.`,
      text: `Mix the ${early ? 'oil, ' : ''}${p.salt ? 'salt, ' : ''}paprika${p.salt ? '' : ' and'}${p.salt ? ' and' : ''} pepper in the small bowl.\nWith the air fryer off, set the left drawer on the trivet by the board.`,
      uses: [...(p.salt ? [{ ing: 'kosherSalt' as const, g: by(p.salt) }] : []), { ing: 'smokedPaprika', g: by(1.15) }, { ing: 'blackPepper', g: by(0.3) }, ...(early ? [{ ing: 'neutralOil' as const, g: by(p.oil) }] : [])],
      why: p.wash ? 'Hands that touched raw meat should never touch a jar or a handle.' : 'Mixed first, the spices spread evenly.',
      wrong: [{ sign: 'The metal rack is not in the drawer', fix: 'Put it in now. Food sitting in its own fat goes soft underneath.' }],
    },
    {
      id: 'protein', part: p.timer, hands: 'on', min: pid === 'tofu' ? 4 : { 1: 2, 2: 3 }, ...(p.wash ? { raw: true as const } : {}), pan: 'fryer', tools: ['board', ...(pid === 'tofu' || pid === 'italianSausage' ? ['chefKnife' as const] : [])],
      short: `${p.quick} Into the drawer, space between.`,
      text: `${p.prep}\n${pid === 'tofu' ? 'Spread it in the left drawer in one layer' : `Lay ${p.it} in the left drawer with space between`}.`,
      uses: [{ ing: pid, g: by(p.g), cut: p.cut, ...(pid === 'italianSausage' ? { eaten: 0.92 } : {}) }, ...(p.oil && !early ? [{ ing: 'neutralOil' as const, g: by(p.oil) }] : []), ...(pid === 'tofu' ? [{ ing: 'cornstarch' as const, g: by(5.4) }] : [])],
      why: 'Dry outsides brown. Wet ones steam.',
      wrong: [p.wrong, ...(p.wash ? [{ sign: 'It smells sour or feels slimy', fix: 'Throw it away. Cooking will not make it safe. Use tofu or eggs tonight.' }] : [])],
    },
    ...(p.wash ? [{
      id: 'wash', part: p.timer, hands: 'on', min: 2, kind: 'wash',
      short: `Wash the ${p.wash}. Hands last, 20 seconds.`,
      text: `With hot soapy water, wash the ${p.wash}.\nWash your hands last, for 20 seconds.`,
      why: 'Clean hands are what let you touch the drawers and the sauce next.',
      wrong: [{ sign: 'You touched the drawer handle', fix: 'Wipe it with hot soapy water before you slide it in.' }],
    } satisfies Step] : []),
    ...cooking(1), ...cooking(2),
    {
      id: 'check', part: p.timer, hands: 'on', min: 2, pan: 'fryer', tools: [...(p.probe ? ['thermometer' as const] : []), 'tongs', 'mitts', 'trivet', 'plate'],
      short: pid === 'salmon'
        ? 'Salmon timer: safe minimum {temp:fish}. Below it, softer: {lower:fish}. Clean plate. Vegetables timer: right off.'
        : `${p.timer} timer: ${p.probe ? `{temp:${p.probe.temp}} in every piece` : 'crisp and gold'}. ${p.probe ? 'Low' : 'Pale'}? ${p.more} more minutes. Vegetables timer: right off.`,
      text: pid === 'salmon'
        ? 'Salmon timer rings: drawer on the trivet, probe. Safe minimum {temp:fish}. Softer, below it: {lower:fish}. Low? 2 more minutes.\nClean plate. Vegetables timer: right off.'
        : `${p.timer} timer rings: drawer on the trivet, ${p.done}. ${p.probe ? 'Low' : 'Pale'}? ${p.more} more minutes.\nVegetables timer rings: right drawer off.\n${p.rest ? 'Clean plate, rest 3 minutes' : 'Clean tongs, clean plate'}.`,
      heat: { on: 'fryer', left: pBox, right: vBox }, cue: `${p.cue} Vegetables are tender with brown edges.`,
      ...(p.probe ? { check: p.probe } : {}),
      why: pid === 'bonelessThighs' ? 'Thighs are safe at this number, and more tender at {best:thighs}.' : 'Every piece is a different size, so every piece gets checked.',
      wrong: [
        { sign: 'Not there yet', fix: `Tap the ${p.timer} timer and add ${p.more} minutes. ${p.probe ? 'Wash the probe before it goes in again.' : 'Shake the drawer first.'}` },
        { sign: 'The vegetables are still pale', fix: 'Give the right drawer 2 to 3 more minutes. The rest can wait, uncovered.' },
      ],
    },
    {
      id: 'taste', part: 'Plate', hands: 'on', min: 1, kind: 'taste', tools: ['mitts', 'trivet'],
      short: 'Taste a vegetable with a little sauce. Fix the salt.',
      text: `Set the right drawer on the trivet and let one piece cool.\nTaste it dipped in the ${sauce.name}. It should be sweet, browned and well seasoned.`,
      wrong: [
        { sign: 'Flat', fix: 'Sprinkle a small pinch of salt over the vegetables while they are hot, and shake.' },
        { sign: 'Heavy', fix: 'Squeeze lemon over them, or add a few drops of vinegar.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 1, kind: 'plate', tools: ['plate', 'tongs'],
      short: `${cap(sauce.name)} down first. Vegetables, then the ${p.name}. Bread.`,
      text: `Spread the ${sauce.name} on the plate. Put the vegetables and the ${p.name} on it, and the bread beside it.`,
      uses: [{ ing: 'crustyBread', g: by(50) }],
      why: 'Sauce underneath keeps the browned tops crisp.',
      wrong: [{ sign: 'It all looks brown', fix: 'Leave some sauce showing, and drizzle the last spoonful over the vegetables.' }],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: 'Eat. Leftovers in the fridge within 2 hours.',
      text: 'Sit down and eat while it is crisp.\nLeftovers go in the fridge within 2 hours. Eat by {day:3}, reheated to {temp:leftovers}.',
      wrong: [{ sign: 'It needs something', fix: 'Drag it through more sauce, or squeeze over some lemon.' }],
    },
  ];
  const cooked = p.g * 0.78 + veg.reduce((t, v) => t + v.g * 0.72, 0) + 50 + 35;
  return { steps, cookedG: by(Math.round(cooked / 5) * 5) };
}

export default {
  id: 'fryer-dinner',
  name: 'Air Fryer Protein and Vegetable',
  line: 'One drawer each, done at the same moment, on a sauce you stirred while you waited.',
  tag: 'F',
  level: 1,
  skills: ['Timing two foods to finish together', 'Using a thermometer', 'Making a no-cook sauce'],
  lunch: true,
  tested: false,
  methods: ['fryer'],
  serves: [1, 2],
  scaleNote: { fryer: { 1: 'One portion in each drawer, with plenty of space.', 2: 'Two portions in each drawer, still in one layer. The vegetables take about 2 minutes longer.' } },
  works: 'Each drawer has its own setting, so the protein and the vegetable each get what they need. The slower one goes in first and they end together. That quiet time is enough to wash up and stir a sauce.',
  slots: [
    { id: 'protein', label: 'Protein', options: [{ ing: 'bonelessThighs', note: 'The hardest one to overcook.' }, { ing: 'chickenBreast', note: 'Check it on time. It dries out quickly.' }, { ing: 'salmon', note: 'The fastest one.' }, { ing: 'porkChop' }, { ing: 'italianSausage', note: 'Already seasoned. The richest one. One and a half links each.' }, { ing: 'tofu', note: 'Coated in cornstarch so it crisps.' }] },
    { id: 'vegetables', label: 'Vegetables', max: 2, options: Object.entries(VEG).map(([ing, v]: [string, Veg]) => ({ ing: ing as IngredientId, note: v.note })) },
    { id: 'sauce', label: 'Sauce', options: [{ ing: 'greekYogurt', note: 'Cool and lemony. Good with everything.' }, { ing: 'dijon', note: 'Honey mustard. Best with pork, sausage or chicken.' }, { ing: 'tahini', note: 'Nutty and rich. Best with tofu or carrots.' }, { ing: 'chiliCrisp', note: 'Hot and savory.' }, { ing: 'parsley', note: 'A sharp green sauce. Best with salmon.' }, { ing: 'cilantro', note: 'A green sauce with lime.' }] },
  ],
  make,
  plating: ['Spread the sauce in a wide curve with the back of a spoon.', 'Vegetables on one half, piled up.', 'Protein leaning on them, browned side up.', 'Bread at the edge, out of the sauce.'],
  // Read as search extracts. The pages themselves could not be opened from where this was written.
  sources: [
    { name: 'A Couple Cooks: Air Fryer Chicken Breast', url: 'https://www.acouplecooks.com/air-fryer-chicken-breast' },
    { name: 'Foodess: Air Fryer Boneless Chicken Thighs', url: 'https://foodess.com/air-fryer-boneless-chicken-thighs/comment-page-1/' },
    { name: 'Well Plated: Air Fryer Salmon', url: 'https://www.wellplated.com/air-fryer-salmon' },
    { name: 'Wholesome Yum: Air Fryer Pork Chops', url: 'https://www.wholesomeyum.com/air-fryer-pork-chops/comment-page-1/' },
    { name: "America's Test Kitchen: Air-Fryer Italian Sausage and Pepper Sub", url: 'https://www.americastestkitchen.com/recipes/12447-air-fryer-italian-sausage-and-pepper-sub' },
    { name: 'Food Network: Air Fryer Tofu with Rice Noodles', url: 'https://www.foodnetwork.com/recipes/food-network-kitchen/air-fryer-tofu-with-rice-noodles-14197828.amp' },
    { name: 'Blue Jean Chef: Air Fryer Cooking Charts', url: 'https://bluejeanchef.com/cooking-school/air-fryer-cooking-charts' },
    { name: 'USDA FSIS: Air Fryers and Food Safety', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/air-fryers-and-food-safety' },
  ],
} satisfies Formula;
