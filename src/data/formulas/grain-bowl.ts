import type { IngredientId } from '../ingredients.ts';
import type { TempKey } from '../temps.ts';
import type { Formula, Heat, Picks, Problem, Step, Use } from '../types.ts';

const BASE = {
  quinoa: { name: 'quinoa', timer: 'Quinoa', g: 65, water: { 1: '¾ cup', 2: '1⅓ cups' }, min: 15, cooked: 175, cue: 'Tiny white rings have come loose from the grains.' },
  jasmineRice: { name: 'rice', timer: 'Rice', g: 65, water: { 1: '⅔ cup', 2: '1 cup' }, min: 12, cooked: 170, cue: 'Only a wisp of steam at the lid.' },
  cookedRice: { name: 'rice', timer: 'Rice', g: 170, water: { 1: '2 tbsp', 2: '¼ cup' }, min: 6, cooked: 175, cue: 'Steam pushes at the lid.' },
};

interface Protein {
  name: string; it: 'it' | 'them'; timer: string; g: number; cut: string; min: [number, number]; oil: number; salt: number; raw?: string; look?: true;
  prep: string; quick: string; cook: string; cue: string; ready: string; readyShort: string; check?: { temp: TempKey; probe: string }; wrong: Problem;
}
const pan = 'Skillet back on medium with the oil. ';
const chicken = { name: 'chicken', it: 'it', timer: 'Chicken', g: 150, cut: '¾ inch pieces', oil: 4.5, salt: 0.7, raw: 'board, knife, counter, faucet, handles and phone', prep: 'Pat the chicken dry, do not rinse it, and cut it into ¾ inch pieces.', quick: 'cut the chicken into ¾ inch pieces' } as const;
const PROTEIN = {
  bonelessThighs: {
    ...chicken, min: [7, 9], cook: `${pan}Add the chicken in one layer for {timer:protein}. Leave it 2 minutes, then stir now and then.`, cue: 'A steady sizzle, and gold patches underneath before you stir.',
    ready: 'probe the three biggest pieces for {temp:poultry}. Low? 2 more minutes.', readyShort: 'biggest pieces need {temp:poultry}. Low? 2 more minutes.',
    check: { temp: 'poultry', probe: 'Into the middle of the three biggest pieces, from the side.' }, wrong: { sign: 'The pieces stick', fix: 'Leave them 1 more minute. Meat lets go of the pan once it has browned.' },
  },
  egg: {
    name: 'eggs', it: 'them', timer: 'Eggs', g: 100, cut: 'fried under a lid', min: [4, 5], oil: 4.5, salt: 0.35, look: true,
    prep: '', quick: '', cook: 'Skillet to medium-low with the oil. Crack in 2 eggs a person and salt them.\nLid on for {timer:protein}. Then wash your hands.', cue: 'The whites turn solid from the edge in, and a pale film covers the yolks.',
    ready: 'white and yolk should both be firm. Press a yolk with a spoon. Soft? Lid on, 1 more minute.', readyShort: 'white and yolk firm? If not, lid on, 1 more minute.',
    check: { temp: 'eggs', probe: 'Press each yolk with the back of a spoon. Firm all the way means done.' }, wrong: { sign: 'The edges go brown and hard', fix: 'Turn it down and add a teaspoon of water before the lid goes back on.' },
  },
  chickpeas: {
    name: 'chickpeas', it: 'them', timer: 'Chickpeas', g: 165, cut: 'drained and patted dry', min: [7, 9], oil: 6.75, salt: 0.35,
    prep: 'Drain and rinse the chickpeas. Roll them in a towel until dry.', quick: 'drain the chickpeas and dry them well', cook: `${pan}Add the chickpeas for {timer:protein}. Shake the pan once a minute.`, cue: 'They crackle, turn gold and wrinkle a little.',
    ready: 'taste one. It should be crisp outside and soft inside. If not, 2 more minutes.', readyShort: 'crisp outside, soft inside? If not, 2 more minutes.', wrong: { sign: 'They pop out of the pan', fix: 'They were damp. Rest the lid on, tilted, until it calms down.' },
  },
  salmon: {
    name: 'salmon', it: 'it', timer: 'Salmon', g: 170, cut: '1 fillet each, skin on', min: [9, 10], oil: 2.25, salt: 0.7, raw: 'board, counter and faucet',
    prep: 'Pat the salmon very dry, the skin too.', quick: 'pat the salmon very dry', cook: `${pan}Lay the salmon in, skin down, for {timer:protein}. Leave it 6 minutes, then turn it over.`, cue: 'The pale color climbs up the side. Turn it when it is most of the way up.',
    ready: 'probe it. Safe minimum {temp:fish}. Many cooks stop at {lower:fish} for a softer center.', readyShort: 'safe minimum {temp:fish}. Below it, softer: {lower:fish}.',
    check: { temp: 'fish', probe: 'Into the thickest part, from the side.' }, wrong: { sign: 'The skin sticks', fix: 'Wait 1 more minute. It lets go when it is crisp.' },
  },
  shrimp: {
    name: 'shrimp', it: 'them', timer: 'Shrimp', g: 150, cut: 'whole, patted dry', min: [4, 5], oil: 4.5, salt: 0.35, raw: 'board, counter and faucet', look: true,
    prep: 'Pat the shrimp very dry with paper towels.', quick: 'pat the shrimp very dry', cook: `${pan}Lay the shrimp in flat for {timer:protein}. Turn each one over halfway.`, cue: 'They curl into a loose C and turn pink, one side then the other.',
    ready: 'cut the thickest one open. It should be pearly or white, not gray and glassy. If not, 1 more minute.', readyShort: 'pearly or white all through? If not, 1 more minute.',
    check: { temp: 'shellfish', probe: 'Cut the thickest shrimp in half and look at the middle.' }, wrong: { sign: 'Water pools in the pan', fix: 'They were wet or still icy. Burner off, spoon the water into a cup, then light it again.' },
  },
  chickenBreast: {
    ...chicken, min: [6, 8], cook: `${pan}Add the chicken in one layer for {timer:protein}. Leave it 2 minutes, then stir now and then.`, cue: 'A steady sizzle, and the pieces turn from pink to white with gold patches.',
    ready: 'probe the three biggest pieces for {temp:poultry}. Low? 1 more minute.', readyShort: 'biggest pieces need {temp:poultry}. Low? 1 more minute.',
    check: { temp: 'poultry', probe: 'Into the middle of the three biggest pieces, from the side.' }, wrong: { sign: 'It looks dry', fix: 'It went a little long. Give it extra sauce, and start checking a minute sooner next time.' },
  },
  tofu: {
    name: 'tofu', it: 'it', timer: 'Tofu', g: 170, cut: '¾ inch cubes', min: [9, 11], oil: 6.75, salt: 0.7,
    prep: 'Press the tofu between paper towels until dry. Cut it into ¾ inch cubes.', quick: 'dry the tofu and cut ¾ inch cubes', cook: `${pan}Add the tofu in one layer for {timer:protein}. Turn the cubes every 3 minutes.`, cue: 'A quiet, steady sizzle, and each side slides free once it is gold.',
    ready: 'at least two sides of each cube should be gold and crisp. If not, 2 more minutes.', readyShort: 'gold on two sides? If not, 2 more minutes.', wrong: { sign: 'The cubes break', fix: 'Turn them only once they slide freely. Broken bits crisp up well.' },
  },
} satisfies Partial<Record<IngredientId, Protein>>;

interface Veg { name: string; g: number; cut: string; prep: string; /** When it goes in, counted back from the end. */ left: 10 | 7 | 4 | 2; note?: string }
const COOKED = {
  broccoli: { name: 'broccoli', g: 140, cut: '1 inch florets', prep: 'Cut the broccoli into 1 inch florets.', left: 7 },
  sweetPotato: { name: 'sweet potato', g: 140, cut: '½ inch cubes', prep: 'Cut the sweet potato into ½ inch cubes.', left: 10, note: 'The slowest one, and the sweetest.' },
  mushrooms: { name: 'mushrooms', g: 160, cut: '¼ inch slices', prep: 'Slice the mushrooms ¼ inch thick.', left: 7 },
  kale: { name: 'kale', g: 80, cut: 'ribbons, no stems', prep: 'Pull out the kale stems and slice the leaves.', left: 4 },
  zucchini: { name: 'zucchini', g: 160, cut: '½ inch half moons', prep: 'Halve the zucchini the long way, slice ½ inch thick.', left: 7 },
  redPepper: { name: 'pepper', g: 150, cut: '½ inch strips', prep: 'Cut the pepper into ½ inch strips.', left: 7 },
  carrot: { name: 'carrots', g: 130, cut: '¼ inch coins', prep: 'Peel the carrots and slice into ¼ inch coins.', left: 10 },
  spinach: { name: 'spinach', g: 90, cut: 'whole leaves', prep: 'Rinse the spinach and shake it dry.', left: 2 },
  asparagus: { name: 'asparagus', g: 140, cut: '1 inch lengths', prep: 'Cut the asparagus into 1 inch lengths.', left: 4 },
  greenBeans: { name: 'green beans', g: 130, cut: '1 inch lengths', prep: 'Cut the green beans into 1 inch lengths.', left: 7 },
  corn: { name: 'corn', g: 90, cut: 'straight from the freezer', prep: 'Keep the corn frozen.', left: 4 },
} satisfies Partial<Record<IngredientId, Veg>>;

interface Raw { name: string; g: number; cut: string; prep: string; herb?: true; note?: string }
const RAW = {
  cucumber: { name: 'cucumber', g: 80, cut: '½ inch cubes', prep: 'Cut the cucumber into ½ inch cubes.' },
  cherryTomatoes: { name: 'tomatoes', g: 80, cut: 'halved', prep: 'Cut the tomatoes in half.' },
  cabbage: { name: 'cabbage', g: 60, cut: 'shredded thin', prep: 'Shred the cabbage as thin as you can.', note: 'The crunchiest one.' },
  avocado: { name: 'avocado', g: 70, cut: 'sliced', prep: 'Halve the avocado, take out the stone, slice it.', note: 'Creamy, so pick something crisp too.' },
  carrot: { name: 'raw carrot', g: 60, cut: 'ribbons made with a peeler', prep: 'Peel the carrot, then peel it into ribbons.' },
  arugula: { name: 'arugula', g: 25, cut: 'whole leaves', prep: 'Rinse and dry the arugula.' },
  scallion: { name: 'scallions', g: 15, cut: 'thinly sliced', prep: 'Slice the scallions thin.', herb: true },
  parsley: { name: 'parsley', g: 7.5, cut: 'whole leaves', prep: 'Pick the parsley leaves.', herb: true },
  cilantro: { name: 'cilantro', g: 7.5, cut: 'whole leaves', prep: 'Pick the cilantro leaves.', herb: true },
  mint: { name: 'mint', g: 7.5, cut: 'torn', prep: 'Tear the mint.', herb: true },
  dill: { name: 'dill', g: 5, cut: 'small sprigs', prep: 'Pull the dill into small sprigs.', herb: true },
} satisfies Partial<Record<IngredientId, Raw>>;

const juice: Use = { ing: 'lemon', g: 45, cut: 'squeezed', eaten: 0.35 };
const SAUCE = {
  tahini: { name: 'tahini sauce', mix: 'Stir the tahini, lemon juice, salt and 1½ tbsp of water a person', uses: [{ ing: 'tahini', g: 18 }, juice, { ing: 'kosherSalt', g: 0.7 }], good: 'nutty, sharp and well salted', fix: { sign: 'It turned stiff and grainy', fix: 'That is normal at first. Keep adding water by the teaspoon and it goes smooth.' } },
  greekYogurt: { name: 'garlic yogurt', mix: 'Stir the yogurt, lemon juice, oil, garlic powder and salt', uses: [{ ing: 'greekYogurt', g: 60 }, juice, { ing: 'oliveOil', g: 4.5 }, { ing: 'garlicPowder', g: 0.4 }, { ing: 'kosherSalt', g: 0.7 }], good: 'tangy, garlicky and well salted', fix: { sign: 'It is too thick to pour', fix: 'Stir in water a teaspoon at a time.' } },
  soySauce: { name: 'sesame soy sauce', mix: 'Stir the soy sauce, sesame oil, honey and vinegar', uses: [{ ing: 'soySauce', g: 12 }, { ing: 'sesameOil', g: 6.75 }, { ing: 'honey', g: 5 }, { ing: 'sherryVinegar', g: 7.5 }], good: 'salty, sweet and sharp', fix: { sign: 'The honey sits at the bottom', fix: 'Keep stirring. If it is stiff, add a teaspoon of warm water.' } },
  dijon: { name: 'mustard dressing', mix: 'Stir the mustard, vinegar, honey, salt and oil', uses: [{ ing: 'dijon', g: 7.5 }, { ing: 'sherryVinegar', g: 7.5 }, { ing: 'honey', g: 3.5 }, { ing: 'kosherSalt', g: 0.35 }, { ing: 'oliveOil', g: 11.25 }], good: 'sharp, with a little sweetness', fix: { sign: 'The oil floats on top', fix: 'Stir hard for 20 seconds, then again before you pour.' } },
} satisfies Partial<Record<IngredientId, { name: string; mix: string; uses: Use[]; good: string; fix: Problem }>>;
const CRUNCH = { almonds: ['almonds', 15, 'roughly chopped'], chiliCrisp: ['chili crisp', 8, undefined] } as const;

const join = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const pick = <T extends string>(picks: Picks, slot: string, first: T) => (picks[slot]?.length ? picks[slot] : [first]) as [T, ...T[]];
const by = (g: number) => ({ 1: g, 2: g * 2 });
const forBoth = (uses: Use[]): Use[] => uses.map(u => ({ ...u, g: by(u.g as number) }));
const hot = (level: 'medium' | 'medium-low' = 'medium'): Heat => ({ on: 'burner', burner: 'front-right', level, flame: level === 'medium' ? 'Flames reaching the edge of the pan, not past it' : 'Flames about halfway to the edge of the pan' });
const LOW: Heat = { on: 'burner', burner: 'center', level: 'low', flame: 'High until it boils, then the smallest flame that stays lit' };

function make(picks: Picks) {
  const bid = pick<keyof typeof BASE>(picks, 'base', 'quinoa')[0];
  const base = BASE[bid];
  const left = bid === 'cookedRice';
  const pid = pick<keyof typeof PROTEIN>(picks, 'protein', 'bonelessThighs')[0];
  const p: Protein = PROTEIN[pid];
  const cids = pick<keyof typeof COOKED>(picks, 'cooked', 'broccoli');
  const veg = cids.map(ing => ({ ing, ...(COOKED[ing] as Veg) })).map(v => ({ ...v, g: Math.round((v.g * (cids.length > 1 ? 0.55 : 1)) / 5) * 5 }));
  const rids = pick<keyof typeof RAW>(picks, 'raw', 'cucumber');
  const big = rids.filter(r => !(RAW[r] as Raw).herb).length;
  const raw = rids.map(ing => ({ ing, ...(RAW[ing] as Raw) })).map(v => ({ ...v, g: v.herb || big < 2 ? v.g : Math.round((v.g * 0.6) / 5) * 5 }));
  const sauce = SAUCE[pick<keyof typeof SAUCE>(picks, 'sauce', 'tahini')[0]];
  const xid = pick<keyof typeof CRUNCH>(picks, 'crunch', 'almonds')[0];
  const [crunch, crunchG, crunchCut] = CRUNCH[xid];
  const waves = ([10, 7, 4, 2] as const).map(l => ({ left: l, names: veg.filter(v => v.left === l).map(v => v.name) })).filter(w => w.names.length);
  const later = waves.slice(1).map(w => `With ${w.left} minutes left, add the ${join(w.names)}.`).join(' ');
  const cooking = { 1: waves[0].left, 2: waves[0].left + 2 };
  const grainTimer = { id: 'grain', name: base.timer, min: base.min };

  const steps: Step[] = [
    ...(left ? [] : [{
      id: 'grain', part: base.timer, hands: 'on', min: 3, pan: 'saucepan', tools: ['scale'],
      short: { 1: `Boil the ${base.name}, salt and ${base.water[1]} of water. Lid on, low, {timer:grain}.`, 2: `Boil the ${base.name}, salt and ${base.water[2]} of water. Lid on, low, {timer:grain}.` },
      text: {
        1: `Put the ${base.name}, salt and ${base.water[1]} of water in the saucepan and bring it to a boil.\nLid on, flame down to low, {timer:grain}.`,
        2: `Put the ${base.name}, salt and ${base.water[2]} of water in the saucepan and bring it to a boil.\nLid on, flame down to low, {timer:grain}.`,
      },
      heat: LOW, cue: 'Bubbles all over the top, then only a wisp of steam at the lid.',
      uses: [{ ing: bid, g: by(base.g) }, { ing: 'kosherSalt', g: by(0.35) }], timers: [grainTimer],
      why: 'It cooks in its own steam, so the lid stays shut.',
      wrong: [
        { sign: 'It foams over', fix: 'Tilt the lid for a few seconds, turn the flame down, then close it again.' },
        { sign: 'The flame goes out on low', fix: 'Turn the knob off, wait a minute, light it again and set it a little higher.' },
        ...(bid === 'quinoa' ? [{ sign: 'The packet does not say it was rinsed', fix: 'Swirl it in cold water and pour the water off first. The coating tastes bitter.' }] : []),
      ],
    } satisfies Step]),
    {
      id: 'raw', part: 'Raw vegetables', hands: 'on', min: { 1: 1 + raw.length, 2: 2 + raw.length }, tools: ['board', 'chefKnife', ...(rids.includes('carrot') ? ['peeler' as const] : [])],
      short: `Raw things first: ${join(raw.map(v => v.name))}. Set aside.`,
      text: `${raw.map(v => v.prep).join('\n')}\nSet aside, away from the stove.`,
      uses: raw.map(v => ({ ing: v.ing, g: by(v.g), cut: v.cut })),
      why: 'What you eat raw gets the clean board first.',
      wrong: [{ sign: 'It is wet', fix: 'Blot it with a paper towel. Water thins the sauce.' }],
    },
    {
      id: 'cut', part: 'Cooked vegetables', hands: 'on', min: { 1: 1 + veg.length, 2: 2 + veg.length * 2 }, tools: ['board', 'chefKnife'],
      short: `Get the ${join(veg.map(v => v.name))} ready.${xid === 'almonds' ? ' Chop the almonds.' : ''}`,
      text: `${veg.map(v => v.prep).join('\n')}${xid === 'almonds' ? '\nChop the almonds roughly.' : ''}`,
      uses: [...veg.map(v => ({ ing: v.ing, g: by(v.g), cut: v.cut })), ...(xid === 'almonds' ? [{ ing: xid, g: by(crunchG), cut: crunchCut }] : [])],
      wrong: [{ sign: 'Pieces are different sizes', fix: 'Cut the big ones again so they finish together.' }],
    },
    {
      id: 'sauce', part: 'Sauce', hands: 'on', min: 2, tools: ['smallBowl', 'spoons'],
      short: `Mix the ${sauce.name}.`, text: `${sauce.mix} in the small bowl until smooth.`, uses: forBoth(sauce.uses),
      why: 'The sauce ties plain parts into one dinner, so it is worth getting right.', wrong: [sauce.fix],
    },
    {
      id: 'veg', part: 'Cooked vegetables', hands: 'on', min: cooking, pan: 'skillet', tools: ['spatula'],
      short: `Front-right, medium. Oil, ${join(waves[0].names)}, salt, {timer:veg}.${waves.slice(1).map(w => ` ${w.left} left: ${join(w.names)}.`).join('')}`,
      text: `Cook the ${join(waves[0].names)} in the skillet with the oil and salt for {timer:veg}. Stir now and then.${later && `\n${later}`}`,
      heat: hot(), cue: 'A steady sizzle, bright color, and brown on the cut sides.',
      uses: [{ ing: 'oliveOil', g: by(4.5) }, { ing: 'kosherSalt', g: by(0.35) }], timers: [{ id: 'veg', name: 'Vegetables', min: cooking }],
      why: 'Leave them alone between stirs. Brown spots need time against the pan.',
      wrong: [
        { sign: 'Browning but still hard', fix: 'Add 2 tbsp of water and put the lid on for 2 minutes.' },
        { sign: left ? 'Watery and pale' : `The ${base.timer} timer rings now`, fix: left ? 'Stop stirring for a minute and let the water boil off.' : 'Turn the center burner off and leave the lid on. Then carry on here.' },
      ],
    },
    {
      id: 'taste-veg', part: 'Cooked vegetables', hands: 'on', min: 1, kind: 'taste', tools: ['plate'],
      short: 'Vegetables timer: taste a piece with sauce. Then onto a plate.',
      text: `Vegetables timer rings: taste a piece with a drop of the ${sauce.name}. It should be tender, and the sauce ${sauce.good}.\nMove them to a plate.`,
      why: 'Fix the sauce now, before you handle anything raw.',
      wrong: [
        { sign: 'The sauce is flat', fix: 'Stir in a small pinch of salt and taste again.' },
        { sign: 'The sauce is harsh', fix: 'Stir in a little honey, or a little more of what is creamy or oily in it.' },
        { sign: 'The vegetables are still hard', fix: 'Give them 2 more minutes.' },
      ],
    },
    ...(left ? [] : [{
      id: 'grain-off', part: base.timer, hands: 'on', min: 1, pan: 'saucepan',
      short: `${base.timer} timer rings: center burner off, lid stays on.`,
      text: `${base.timer} timer rings: turn the center burner off.\nLeave the lid on while you cook the ${p.name}.`,
      why: 'Resting lets the last steam soak in, so it comes out fluffy.',
      wrong: [{ sign: 'You looked and there is water left', fix: 'Lid back on, lowest flame, 2 more minutes. Then turn it off.' }],
    } satisfies Step]),
    ...(p.prep ? [{
      id: 'protein', part: p.timer, hands: 'on', min: { 1: 2, 2: 3 }, ...(p.raw ? { raw: true as const } : {}), tools: pid === 'chickpeas' ? ['colander', 'canOpener'] : ['board', 'chefKnife', 'plate'],
      short: `Salt on a clean plate, then ${p.quick}. Season.`,
      text: `Put the salt on a clean plate.\n${p.prep} Turn ${p.it} in the salt.`,
      uses: [{ ing: 'kosherSalt', g: by(p.salt) }, { ing: pid, g: by(p.g), cut: p.cut }],
      why: 'Dry outsides brown. Wet ones steam.',
      wrong: [p.raw ? { sign: 'It smells sour or feels slimy', fix: 'Throw it away. Cooking will not make it safe. Use eggs or chickpeas instead.' } : { sign: 'Still damp', fix: 'Blot once more with a dry towel. Water makes hot oil spit.' }],
    } satisfies Step] : []),
    ...(p.raw ? [{
      id: 'wash', part: p.timer, hands: 'on', min: 2, kind: 'wash',
      short: `Wash the ${p.raw}. Hands last, 20 seconds.`,
      text: `With hot soapy water, wash the ${p.raw}.\nWash your hands last, for 20 seconds.`,
      why: 'Hands go last because they touch everything else you clean.',
      wrong: [{ sign: 'You touched something else on the way', fix: 'Wipe it with hot soapy water too, then wash your hands again.' }],
    } satisfies Step] : []),
    ...(left ? [{
      id: 'grain', part: 'Rice', hands: 'on', min: 1, pan: 'saucepan', tools: ['scale'],
      short: { 1: 'Center burner, low. Rice and 2 tbsp of water, lid on, {timer:grain}.', 2: 'Center burner, low. Rice and ¼ cup of water, lid on, {timer:grain}.' },
      text: { 1: 'Break the cold rice into the saucepan and add 2 tbsp of water.\nLid on, center burner, low, {timer:grain}.', 2: 'Break the cold rice into the saucepan and add ¼ cup of water.\nLid on, center burner, low, {timer:grain}.' },
      heat: { on: 'burner', burner: 'center', level: 'low', flame: 'The smallest flame that stays lit' }, cue: base.cue,
      uses: [{ ing: bid, g: by(base.g), cut: 'cold, broken up' }], timers: [grainTimer],
      why: 'A little water turns to steam and softens the hard grains.',
      wrong: [
        { sign: 'It is over 3 days old, or sat out warm for more than an hour', fix: 'Throw it away. It can hold a poison that heat does not remove. Cook fresh rice.' },
        { sign: 'It catches on the bottom', fix: 'Add another spoon of water and stir once.' },
      ],
    } satisfies Step] : []),
    {
      id: 'cook', part: p.timer, hands: 'on', min: { 1: p.min[0], 2: p.min[1] }, pan: 'skillet', tools: ['spatula'],
      short: pid === 'egg' ? 'Medium-low. Oil, 2 eggs a person, salt. Lid on, {timer:protein}. Wash hands.' : `Front-right, medium. Oil, then the ${p.name}, {timer:protein}.${p.raw ? ' Wash the empty plate and your hands.' : ''}`,
      text: p.cook + (p.raw ? '\nWash the empty plate and your hands.' : ''), heat: hot(pid === 'egg' ? 'medium-low' : 'medium'), cue: p.cue,
      uses: [{ ing: 'neutralOil', g: by(p.oil) }, ...(pid === 'egg' ? [{ ing: pid, g: by(p.g), cut: p.cut }, { ing: 'kosherSalt' as const, g: by(p.salt) }] : [])], timers: [{ id: 'protein', name: p.timer, min: { 1: p.min[0], 2: p.min[1] } }],
      wrong: [{ sign: 'No sizzle', fix: `The pan is not hot yet. Leave the ${p.name} alone until you hear it.` }, p.wrong],
    },
    {
      id: 'check', part: p.timer, hands: 'on', min: 1, pan: 'skillet', tools: p.check && !p.look ? ['thermometer', 'spatula'] : ['spatula'],
      short: `${p.timer} timer: ${p.readyShort} Burner off.`,
      text: `${p.timer} timer rings: ${p.ready}\nThen turn the burner off.`,
      heat: hot(pid === 'egg' ? 'medium-low' : 'medium'), cue: pid === 'egg' ? 'Nothing clear or runny is left around the yolk.' : pid === 'shrimp' ? 'Pink outside, with no gray patches.' : p.check ? 'Browned outside, and no raw look at the edges.' : 'Gold and crisp at the edges.',
      ...(p.check ? { check: p.check } : {}),
      wrong: [
        { sign: 'Not ready yet', fix: `Tap the ${p.timer} timer, add a minute and check again.${p.check && !p.look ? ' Wash the probe between checks.' : ''}` },
        { sign: 'Ready before the rest', fix: 'Burner off and leave it in the pan. It stays warm for 5 minutes.' },
      ],
    },
    ...(left ? [{
      id: 'grain-check', part: 'Rice', hands: 'on', min: 1, pan: 'saucepan', tools: ['thermometer'],
      short: 'Rice timer: {temp:leftovers} in the middle. Low? 2 more minutes. Burner off.',
      text: 'Rice timer rings: stir, then probe the middle for {temp:leftovers}. Low? Lid on, 2 more minutes, check again.\nThen turn the burner off.',
      heat: { on: 'burner', burner: 'center', level: 'low', flame: 'The smallest flame that stays lit' }, cue: 'Steaming all through, with soft grains.', check: { temp: 'leftovers', probe: 'Into the middle of the rice, not touching the pot.' },
      wrong: [{ sign: 'Hot at the edge, cool in the middle', fix: 'Stir it, add a spoon of water and put the lid back on.' }, { sign: 'The grains are still hard', fix: 'Add another spoon of water and give it 2 more minutes.' }],
    } satisfies Step] : []),
    {
      id: 'taste', part: 'Bowl', hands: 'on', min: 1, kind: 'taste',
      short: `Fluff the ${base.name}, stir in half the sauce, taste.`,
      text: `Fluff the ${base.name} with a fork and stir in half the ${sauce.name}.\nTaste it. It should be good enough to eat plain.`,
      why: 'Plain grain makes a dull bowl, however good the top is.',
      wrong: [
        { sign: 'Flat', fix: 'Stir in a small pinch of salt while it is hot.' },
        { sign: 'Heavy', fix: 'Add a few drops of lemon or vinegar.' },
      ],
    },
    {
      id: 'plate', part: 'Bowl', hands: 'on', min: 2, kind: 'plate',
      short: `${base.timer}, then everything in its own pile. Sauce, then ${crunch}.`,
      text: `${base.timer} in first. ${p.raw ? 'With a clean spoon, put' : 'Put'} the ${join([p.name, 'cooked vegetables', ...raw.map(v => v.name)])} on top, in separate piles.\nSauce over, then the ${crunch}.`,
      ...(xid === 'chiliCrisp' ? { uses: [{ ing: xid, g: by(crunchG) }] } : {}),
      why: 'Separate piles mean every bite is a little different.',
      wrong: [{ sign: 'The sauce has thickened', fix: 'Stir in a teaspoon of warm water before you pour.' }],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: left ? 'Eat. Do not save it, this rice was reheated once.' : 'Eat. Leftovers in the fridge within 1 hour, raw things apart.',
      text: left ? 'Sit down and eat.\nFinish it tonight. This rice was already stored and reheated once, so do not save it again.' : 'Sit down and eat.\nLeftovers: shallow boxes, fridge within 1 hour, raw things and sauce apart. Eat by {day:3}, cold or reheated to {temp:leftovers}.',
      wrong: [{ sign: 'It needs something', fix: 'Squeeze over some lemon, or add a pinch of salt to the raw vegetables.' }],
    },
  ];
  const cooked = base.cooked + p.g * 0.78 + veg.reduce((t, v) => t + v.g * 0.8, 0) + raw.reduce((t, v) => t + v.g, 0) + 50 + crunchG;
  return { steps, cookedG: by(Math.round(cooked / 5) * 5) };
}

export default {
  id: 'grain-bowl',
  name: 'Grain Bowl with a Good Sauce',
  line: 'Something warm, something raw, something crunchy, and a sauce that pulls it together.',
  tag: 'F',
  level: 2,
  skills: ['Steaming grains', 'Making a sauce that ties a meal together', 'Mixing raw and cooked'],
  lunch: true,
  tested: false,
  methods: ['stove'],
  serves: [1, 2],
  scaleNote: { stove: { 1: 'One big bowl.', 2: 'Two big bowls. Each round in the skillet takes about 2 minutes longer.' } },
  works: 'The grain cooks by itself while you cut, stir a sauce and brown the vegetables. The protein goes last, so it is hot when you eat. Half the sauce goes into the warm grain, where it soaks in, and half goes on top.',
  slots: [
    { id: 'base', label: 'Base', options: [{ ing: 'quinoa', note: 'The most protein.' }, { ing: 'jasmineRice' }, { ing: 'cookedRice', note: 'Leftover, up to 3 days old, chilled within an hour of cooking.' }] },
    { id: 'protein', label: 'Protein', options: [{ ing: 'bonelessThighs' }, { ing: 'egg', note: 'Two fried eggs each. The fastest one.' }, { ing: 'chickpeas', note: 'Fried until crisp. The least protein, so pair with quinoa and yogurt.' }, { ing: 'salmon' }, { ing: 'shrimp' }, { ing: 'chickenBreast' }, { ing: 'tofu' }] },
    { id: 'cooked', label: 'Cooked vegetables', max: 2, options: Object.entries(COOKED).map(([ing, v]: [string, Veg]) => ({ ing: ing as IngredientId, note: v.note })) },
    { id: 'raw', label: 'Raw vegetables and herbs', max: 3, options: Object.entries(RAW).map(([ing, v]: [string, Raw]) => ({ ing: ing as IngredientId, note: v.note })) },
    { id: 'sauce', label: 'Sauce', options: [{ ing: 'tahini', note: 'Lemony and nutty.' }, { ing: 'greekYogurt', note: 'Cool and garlicky.' }, { ing: 'soySauce', note: 'With sesame oil and honey.' }, { ing: 'dijon', note: 'A sharp mustard dressing.' }] },
    { id: 'crunch', label: 'Crunch', options: [{ ing: 'almonds' }, { ing: 'chiliCrisp', note: 'Crunchy and hot.' }] },
  ],
  make,
  plating: ['Grain across the bottom, level.', 'Protein on one side, cooked vegetables on the other.', 'Raw things in the gap between them.', 'Sauce in a thin stream, crunch last.'],
  // Read as search extracts. The pages themselves could not be opened from where this was written.
  sources: [
    { name: 'Food Network: Quinoa Power Bowls with Butternut Squash and Tahini Sauce', url: 'https://www.foodnetwork.com/recipes/food-network-kitchen/quinoa-power-bowls-with-butternut-squash-and-tahini-sauce-9502950' },
    { name: 'Inspired Taste: Tahini Lemon Quinoa Bowls', url: 'https://inspiredtaste.net/54376/tahini-quinoa-bowl' },
    { name: 'From Scratch Fast: Mediterranean Quinoa Bowls with Green Tahini Sauce', url: 'https://fromscratchfast.com/mediterranean-quinoa-bowls/' },
    { name: 'Feasting at Home: Jasmine Rice', url: 'https://www.feastingathome.com/jasmine-rice/' },
  ],
} satisfies Formula;
