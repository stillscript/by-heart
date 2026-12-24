import type { IngredientId } from '../ingredients.ts';
import type { TempKey } from '../temps.ts';
import type { Formula, Heat, Picks, Problem, Step, Use } from '../types.ts';

interface Protein {
  /** With "the" in front. */ name: string; it: 'it' | 'them'; timer: string; g: number; cut: string; min: [number, number];
  prep: string; quick: string; cook: string; cue: string; ready: string; readyShort: string;
  check?: { temp: TempKey; probe: string }; wash?: string; wrong: Problem;
}
interface Veg { name: string; g: number; cut: string; prep: string; /** When it goes in, counted back from the end. */ left: 6 | 4 | 2; note?: string }

const pan = 'Oil in the skillet. Once it runs like water, ';
const pieces = 'in one layer for {timer:protein}. Leave it 2 minutes, then stir now and then.';
const PROTEIN = {
  bonelessThighs: {
    name: 'chicken', it: 'it', timer: 'Chicken', g: 150, cut: '¾ inch pieces', min: [7, 9],
    prep: 'Pat the chicken dry, do not rinse it, and cut it into ¾ inch pieces.', quick: 'cut the chicken into ¾ inch pieces',
    cook: `${pan}add the chicken ${pieces}`, cue: 'A steady sizzle, and gold patches underneath before you stir.',
    ready: 'Probe the three biggest pieces for {temp:poultry}. Low? 2 more minutes, check again.', readyShort: 'biggest pieces need {temp:poultry}. Low? 2 more minutes.',
    check: { temp: 'poultry', probe: 'Into the middle of the three biggest pieces, from the side.' }, wash: 'board, knife, counter, faucet, handles and phone',
    wrong: { sign: 'The pieces stick', fix: 'Leave them 1 more minute. Meat lets go of the pan once it has browned.' },
  },
  chickenBreast: {
    name: 'chicken', it: 'it', timer: 'Chicken', g: 150, cut: '¾ inch pieces', min: [6, 8],
    prep: 'Pat the chicken dry, do not rinse it, and cut it into ¾ inch pieces.', quick: 'cut the chicken into ¾ inch pieces',
    cook: `${pan}add the chicken ${pieces}`, cue: 'A steady sizzle, and the pieces turn from pink to white with gold patches.',
    ready: 'Probe the three biggest pieces for {temp:poultry}. Low? 1 more minute, then check again.', readyShort: 'biggest pieces need {temp:poultry}. Low? 1 more minute.',
    check: { temp: 'poultry', probe: 'Into the middle of the three biggest pieces, from the side.' }, wash: 'board, knife, counter, faucet, handles and phone',
    wrong: { sign: 'It looks dry', fix: 'It went a little long. The sauce covers for it. Next time start checking a minute sooner.' },
  },
  shrimp: {
    name: 'shrimp', it: 'them', timer: 'Shrimp', g: 150, cut: 'whole, patted dry', min: [4, 5],
    prep: 'Pat the shrimp very dry with paper towels. Leave them whole.', quick: 'pat the shrimp very dry',
    cook: `${pan}lay the shrimp in flat for {timer:protein}. Turn each one over halfway.`, cue: 'They curl into a loose C and turn pink, one side then the other.',
    ready: 'Cut the thickest one open. It should be pearly or white, not glassy. If not, 1 more minute.', readyShort: 'pearly or white all through? If not, 1 more minute.',
    check: { temp: 'shellfish', probe: 'Cut the thickest shrimp in half and look at the middle.' }, wash: 'board, counter and faucet',
    wrong: { sign: 'Water pools in the pan', fix: 'They were wet or still icy. Burner off, spoon the water into a cup, then light it again.' },
  },
  egg: {
    name: 'eggs', it: 'them', timer: 'Eggs', g: 150, cut: 'beaten', min: [2, 3],
    prep: 'Beat 3 eggs a person until no streaks of white are left.', quick: 'beat 3 eggs a person',
    cook: `${pan}pour in the eggs. Wait 20 seconds, then push the set edges to the middle for {timer:protein}.`, cue: 'Soft yellow folds form, and the liquid part shrinks with every push.',
    ready: 'No wet or runny egg should be left. If there is, fold for 30 more seconds.', readyShort: 'nothing runny left? If not, 30 more seconds.',
    check: { temp: 'eggs', probe: 'Look between the folds. All of the egg is firm, with nothing shiny and liquid.' }, wash: 'counter and faucet',
    wrong: { sign: 'It turns brown and lacy', fix: 'The pan is too hot. Lift it off the flame for a few seconds and turn the knob down.' },
  },
  porkChop: {
    name: 'pork', it: 'it', timer: 'Pork', g: 150, cut: '¾ inch pieces', min: [6, 8],
    prep: 'Pat the pork dry and cut it into ¾ inch pieces.', quick: 'cut the pork into ¾ inch pieces',
    cook: `${pan}add the pork ${pieces}`, cue: 'A steady sizzle, and gold patches underneath before you stir.',
    ready: 'Probe the three biggest pieces for {temp:whole}. Low? 1 more minute, check again.', readyShort: 'biggest pieces need {temp:whole}. Low? 1 more minute.',
    check: { temp: 'whole', probe: 'Into the middle of the three biggest pieces. Then let it rest 3 minutes.' }, wash: 'board, knife, counter and faucet',
    wrong: { sign: 'It feels tough when you taste it later', fix: 'It went past the mark. Cut the pieces thinner across the grain, the lines running through the meat.' },
  },
  tofu: {
    name: 'tofu', it: 'it', timer: 'Tofu', g: 170, cut: '¾ inch cubes', min: [9, 11],
    prep: 'Press the tofu between paper towels until dry. Cut it into ¾ inch cubes.', quick: 'dry the tofu and cut ¾ inch cubes',
    cook: `${pan}add the tofu in one layer for {timer:protein}. Turn the cubes every 3 minutes.`, cue: 'A quiet, steady sizzle, and each side slides free once it is gold.',
    ready: 'At least two sides of each cube should be gold and crisp. If not, 2 more minutes.', readyShort: 'gold on two sides? If not, 2 more minutes.',
    wrong: { sign: 'The cubes break', fix: 'Turn them with the flat of the spatula, only once they slide freely. Broken bits crisp up well.' },
  },
} satisfies Partial<Record<IngredientId, Protein>>;

const VEG = {
  redPepper: { name: 'pepper', g: 160, cut: '½ inch squares', prep: 'Cut the pepper into ½ inch squares.', left: 4 },
  broccoli: { name: 'broccoli', g: 150, cut: '1 inch florets', prep: 'Cut the broccoli into 1 inch florets.', left: 6 },
  carrot: { name: 'carrots', g: 140, cut: 'thin coins', prep: 'Peel the carrots and slice into thin coins.', left: 6 },
  mushrooms: { name: 'mushrooms', g: 170, cut: '¼ inch slices', prep: 'Slice the mushrooms ¼ inch thick.', left: 6, note: 'Brown them well. They shrink by half.' },
  cabbage: { name: 'cabbage', g: 150, cut: '½ inch ribbons', prep: 'Slice the cabbage into ½ inch ribbons.', left: 4 },
  zucchini: { name: 'zucchini', g: 170, cut: '½ inch cubes', prep: 'Cut the zucchini into ½ inch cubes.', left: 4 },
  greenBeans: { name: 'green beans', g: 140, cut: '1 inch lengths', prep: 'Cut the green beans into 1 inch lengths.', left: 6 },
  asparagus: { name: 'asparagus', g: 150, cut: '1 inch lengths', prep: 'Cut the asparagus into 1 inch lengths.', left: 4 },
  kale: { name: 'kale', g: 80, cut: 'thin ribbons, no stems', prep: 'Pull out the kale stems. Slice the leaves thin.', left: 4 },
  spinach: { name: 'spinach', g: 100, cut: 'whole leaves', prep: 'Rinse the spinach and shake it dry.', left: 2, note: 'Shrinks to almost nothing, so pair it with something else.' },
  cherryTomatoes: { name: 'tomatoes', g: 120, cut: 'halved', prep: 'Cut the tomatoes in half.', left: 2 },
  peas: { name: 'peas', g: 100, cut: 'straight from the freezer', prep: 'Keep the peas frozen.', left: 2 },
} satisfies Partial<Record<IngredientId, Veg>>;

const garlic: Use = { ing: 'garlic', g: 5, cut: 'finely grated' };
const SAUCE = {
  soySauce: { mix: 'Stir the soy sauce, honey, vinegar and sesame oil', uses: [{ ing: 'soySauce', g: 12 }, { ing: 'honey', g: 3.5 }, { ing: 'sherryVinegar', g: 5 }, { ing: 'sesameOil', g: 4.5 }, garlic] },
  chiliCrisp: { mix: 'Stir the chili crisp, soy sauce, vinegar and sesame oil', uses: [{ ing: 'chiliCrisp', g: 10 }, { ing: 'soySauce', g: 9 }, { ing: 'sherryVinegar', g: 5 }, { ing: 'sesameOil', g: 2.25 }, garlic] },
  fishSauce: { mix: 'Stir the fish sauce, soy sauce, honey and lime juice', uses: [{ ing: 'fishSauce', g: 5 }, { ing: 'soySauce', g: 5 }, { ing: 'honey', g: 3.5 }, { ing: 'lime', g: 35, cut: 'juiced', eaten: 0.35 }, garlic] },
  ginger: { mix: 'Grate the ginger. Stir it with the soy sauce, honey, vinegar and sesame oil', uses: [{ ing: 'ginger', g: 6, cut: 'finely grated' }, { ing: 'soySauce', g: 12 }, { ing: 'honey', g: 3.5 }, { ing: 'sherryVinegar', g: 5 }, { ing: 'sesameOil', g: 4.5 }, garlic] },
} satisfies Partial<Record<IngredientId, { mix: string; uses: Use[] }>>;

const FRESH = { scallion: ['scallions', 15, 'thinly sliced'], cilantro: ['cilantro', 7.5, 'roughly chopped'], basil: ['basil', 7.5, 'torn'], mint: ['mint', 7.5, 'torn'] } as const;

const join = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const pick = <T extends string>(picks: Picks, slot: string, first: T) => (picks[slot]?.length ? picks[slot] : [first]) as [T, ...T[]];
/** Grams for one written out for one and two. */
const by = (g: number) => ({ 1: g, 2: g * 2 });
const forBoth = (uses: Use[]): Use[] => uses.map(u => ({ ...u, g: by(u.g as number) }));
const hot = (flame = 'Flames reaching the edge of the pan, not past it'): Heat => ({ on: 'burner', burner: 'front-right', level: 'medium', flame });

function make(picks: Picks) {
  const pid = pick<keyof typeof PROTEIN>(picks, 'protein', 'bonelessThighs')[0];
  const p: Protein = PROTEIN[pid];
  const ids = pick<keyof typeof VEG>(picks, 'vegetables', 'redPepper');
  const share = [1, 0.55, 0.4][ids.length - 1];
  const veg = ids.map(ing => ({ ing, ...(VEG[ing] as Veg) })).map(v => ({ ...v, g: Math.round((v.g * share) / 5) * 5 }));
  const sauce = SAUCE[pick<keyof typeof SAUCE>(picks, 'sauce', 'soySauce')[0]];
  const fid = pick<keyof typeof FRESH>(picks, 'fresh', 'scallion')[0];
  const [fresh, freshG, freshCut] = FRESH[fid];
  const fried = pick<'cookedRice' | 'jasmineRice'>(picks, 'rice', 'cookedRice')[0] === 'cookedRice';
  const waves = ([6, 4, 2] as const).map(left => ({ left, names: veg.filter(v => v.left === left).map(v => v.name) })).filter(w => w.names.length);
  const later = waves.slice(1).map(w => `With ${w.left} minutes left, add the ${join(w.names)}.`).join(' ');

  const steps: Step[] = [
    fried ? {
      id: 'rice', part: 'Rice', hands: 'on', min: 2,
      short: 'Break up the cold rice. Back in the fridge.',
      text: 'Put the cold rice in the large bowl and break up every lump with damp fingers.\nPut it back in the fridge until you need it.',
      tools: ['bowl', 'scale'], uses: [{ ing: 'cookedRice', g: by(200), cut: 'broken up' }],
      why: 'Cold rice is firm and dry, so it fries. Warm, wet rice turns to paste.',
      wrong: [
        { sign: 'It is over 3 days old, or sat out warm for more than an hour', fix: 'Throw it away. It can hold a poison that heat does not remove. Cook fresh rice and make the stir-fry.' },
        { sign: 'The lumps are hard', fix: 'Press them flat. The last ones soften and fall apart in the pan.' },
      ],
    } : {
      id: 'rice', part: 'Rice', hands: 'on', min: 5, pan: 'saucepan', tools: ['scale'],
      short: { 1: 'Rinse. Boil with ⅔ cup water. Lid on, low, {timer:rice}.', 2: 'Rinse. Boil with 1 cup plus 2 tbsp water. Lid on, low, {timer:rice}.' },
      text: {
        1: 'Rinse the rice in the saucepan and pour the water off. Add ⅔ cup of water and bring it to a boil.\nLid on, flame down to low, {timer:rice}.',
        2: 'Rinse the rice in the saucepan and pour the water off. Add 1 cup plus 2 tbsp of water and boil.\nLid on, flame down to low, {timer:rice}.',
      },
      heat: { on: 'burner', burner: 'center', level: 'low', flame: 'High until it boils, then the smallest flame that stays lit' }, cue: 'Bubbles all over the top, then only a wisp of steam at the lid.',
      uses: [{ ing: 'jasmineRice', g: by(75), cut: 'rinsed' }], timers: [{ id: 'rice', name: 'Rice', min: 12 }],
      why: 'It cooks in its own steam, so the lid stays shut.',
      wrong: [
        { sign: 'It foams over', fix: 'Tilt the lid for a few seconds, turn the flame down, then close it again.' },
        { sign: 'The flame goes out on low', fix: 'Turn the knob off, wait a minute, light it again and set it a little higher.' },
      ],
    },
    {
      id: 'cut', part: 'Vegetables', hands: 'on', min: { 1: 2 + veg.length, 2: 3 + veg.length },
      short: `Get the ${join([...veg.map(v => v.name), fresh])} ready.`,
      text: `${veg.map(v => v.prep).join(' ')}\n${fid === 'scallion' ? 'Slice the scallions thin.' : `${freshCut === 'torn' ? 'Tear' : 'Chop'} the ${fresh}.`}`,
      tools: ['board', 'chefKnife'], uses: [...veg.map(v => ({ ing: v.ing, g: by(v.g), cut: v.cut })), { ing: fid, g: by(freshG), cut: freshCut }],
      why: 'Once the pan is hot there is no time to cut anything.',
      wrong: [
        { sign: 'Pieces are different sizes', fix: 'Cut the big ones again. Even pieces are ready together.' },
        { sign: 'Something round rolls under the knife', fix: 'Cut it in half first and lay the flat side down.' },
      ],
    },
    {
      id: 'sauce', part: 'Sauce', hands: 'on', min: 2,
      short: `Mix the sauce${fried ? '' : ', with cornstarch and water'}. Grate in the garlic.`,
      text: `${sauce.mix} in the small bowl. Grate in the garlic.${fried ? '' : '\nStir in the cornstarch and 3 tbsp of water a person.'}`,
      tools: ['smallBowl', 'spoons', 'zester'], uses: forBoth([...sauce.uses, ...(fried ? [] : [{ ing: 'cornstarch' as const, g: 2.7 }])]),
      why: fried ? 'Garlic burns fast in a bare pan. In the sauce it cannot.' : 'Cornstarch turns the sauce glossy, so it clings to everything.',
      wrong: [
        { sign: 'The honey sits at the bottom', fix: 'Keep stirring. If it is stiff, add a teaspoon of warm water.' },
        { sign: 'You do not like garlic bits', fix: 'Leave the garlic out and add a pinch of garlic powder.' },
      ],
    },
    {
      id: 'protein', part: p.timer, hands: 'on', min: { 1: 3, 2: 4 }, ...(p.check ? { raw: true as const } : {}),
      short: pid === 'egg' ? `Salt first, then ${p.quick}.` : `Salt and cornstarch on a plate, then ${p.quick}. Roll ${p.it} in it.`,
      text: pid === 'egg' ? `Put the salt in a bowl. ${p.prep}` : `Put the salt and cornstarch on a plate.\n${p.prep} Roll ${p.it} in the salt and cornstarch.`,
      tools: pid === 'egg' ? ['bowl', 'whisk'] : ['board', 'chefKnife', 'plate'],
      uses: [{ ing: 'kosherSalt', g: by(0.7) }, ...(pid === 'egg' ? [] : [{ ing: 'cornstarch' as const, g: by(2.7) }]), { ing: pid, g: by(p.g), cut: p.cut }],
      why: pid === 'egg' ? 'Salt keeps the eggs tender.' : 'A thin coat of cornstarch dries the outside, so it browns.',
      wrong: [
        pid === 'egg' ? { sign: 'A piece of shell fell in', fix: 'Scoop it out with a bigger piece of shell. It draws the small one in.' } : { sign: 'The coating is gluey', fix: `It was wet. Pat the ${p.name} with paper towel and toss again.` },
        ...(p.check && pid !== 'egg' ? [{ sign: 'It smells sour or feels slimy', fix: 'Throw it away and use eggs instead. Cooking will not make it safe.' }] : []),
      ],
    },
    ...(p.wash ? [{
      id: 'wash', part: p.timer, hands: 'on', min: 2, kind: 'wash',
      short: `Wash the ${p.wash}. Hands last, 20 seconds.`,
      text: `With hot soapy water, wash the ${p.wash}.\nWash your hands last, for 20 seconds.`,
      why: 'Hands go last because they touch everything else you clean.',
      wrong: [{ sign: 'You touched something else on the way', fix: 'Wipe it with hot soapy water too, then wash your hands again.' }],
    } satisfies Step] : []),
    ...(fried ? [] : [{
      id: 'rice-off', part: 'Rice', hands: 'on', min: 1, pan: 'saucepan',
      short: 'Rice timer rings: burner off, lid stays on.',
      text: 'Rice timer rings: turn the center burner off.\nLeave the lid on. The rice finishes in its own steam while you cook the rest.',
      why: 'Resting evens out the moisture, so the bottom is not wet and the top is not dry.',
      wrong: [{ sign: 'You looked and there is water left', fix: 'Lid back on, lowest flame, 2 more minutes. Then turn it off.' }],
    } satisfies Step]),
    {
      id: 'cook', part: p.timer, hands: 'on', min: { 1: p.min[0], 2: p.min[1] }, pan: 'skillet', tools: ['spatula'],
      short: `Front-right burner, medium. Oil, then the ${p.name}, {timer:protein}.${p.wash && pid !== 'egg' ? ' Wash the empty plate and your hands.' : ''}`,
      text: p.cook + (p.wash && pid !== 'egg' ? '\nWash the plate and hands.' : ''), heat: hot(), cue: p.cue,
      uses: [{ ing: 'neutralOil', g: by(4.5) }], timers: [{ id: 'protein', name: p.timer, min: { 1: p.min[0], 2: p.min[1] } }],
      wrong: [{ sign: 'No sizzle', fix: `The pan is not hot yet. Leave the ${p.name} alone until you hear it.` }, p.wrong],
    },
    {
      id: 'check', part: p.timer, hands: 'on', min: 1, pan: 'skillet', tools: [...(p.check && !['shrimp', 'egg'].includes(pid) ? ['thermometer' as const] : []), 'plate', 'spatula'],
      short: `${p.timer} timer: ${p.readyShort} Clean plate.${p.check ? ` Wash the ${pid === 'egg' ? 'egg bowl, whisk and ' : ''}spatula.` : ''}`,
      text: `${p.timer} timer rings: ${p.ready[0].toLowerCase()}${p.ready.slice(1)}\nClean spoon, onto a clean plate.${p.check ? ` Wash the ${pid === 'egg' ? 'egg bowl, whisk and ' : ''}spatula.` : ''}`,
      heat: hot(), cue: pid === 'egg' ? 'Soft, matte folds with no shine of raw egg.' : pid === 'shrimp' ? 'Pink outside, with no gray patches.' : p.check ? 'Browned outside, and no raw look at the cut edges.' : 'Gold and crisp at the edges.',
      ...(p.check ? { check: p.check } : {}),
      why: 'It cooks once more with the sauce, so taking it out now keeps it tender.',
      wrong: [
        { sign: 'Not ready yet', fix: `Tap the ${p.timer} timer, add a minute and check again.${p.check && !['shrimp', 'egg'].includes(pid) ? ' Wash the probe between checks.' : ''}` },
        { sign: 'The only plate held it raw', fix: 'Wash that plate with hot soapy water before cooked food goes on it.' },
      ],
    },
    {
      id: 'veg', part: 'Vegetables', hands: 'on', min: { 1: waves[0].left, 2: waves[0].left + 2 }, pan: 'skillet', tools: ['spatula'],
      short: `Oil, ${join(waves[0].names)}, salt, {timer:veg}.${waves.length > 1 ? ` ${waves.slice(1).map(w => `${w.left} left: ${join(w.names)}.`).join(' ')}` : ''}`,
      text: `Cook the ${join(waves[0].names)} with the oil and salt for {timer:veg}. Stir often.${later && `\n${later}`}`,
      heat: hot(), cue: 'A lively sizzle, brighter color, and brown at a few edges.',
      uses: [{ ing: 'neutralOil', g: by(4.5) }, { ing: 'kosherSalt', g: by(0.7) }], timers: [{ id: 'veg', name: 'Vegetables', min: { 1: waves[0].left, 2: waves[0].left + 2 } }],
      why: 'What takes longest goes in first, so it all finishes together.',
      wrong: [
        { sign: 'Browning but still hard', fix: 'Add 2 tbsp of water and put the lid on for 1 minute.' },
        { sign: 'Watery and pale', fix: 'Stop stirring for a minute and let the water boil off.' },
      ],
    },
    {
      id: 'taste-veg', part: 'Vegetables', hands: 'on', min: 1, kind: 'taste', pan: 'skillet', tools: ['spatula'],
      short: `Vegetables timer: taste a piece.${fried ? ` Then onto the plate with the ${p.name}.` : ''}`,
      text: `Vegetables timer rings: taste a piece. It should be tender and lightly salted.${fried ? `\nThen move them all to the plate with the ${p.name}.` : '\nLeave them in the pan and turn the burner to low.'}`,
      why: 'The sauce is salty, so the vegetables should taste a little under now.',
      wrong: [
        { sign: 'Still too hard', fix: 'Give them 2 more minutes and taste again.' },
        { sign: 'No taste at all', fix: 'Add a small pinch of salt and stir. The sauce does the rest.' },
      ],
    },
    ...(fried ? [{
      id: 'fry', part: 'Rice', hands: 'on', min: { 1: 5, 2: 7 }, pan: 'skillet', tools: ['spatula', 'thermometer'],
      short: 'Oil and rice, {timer:fry}, stir once a minute. Rice timer: {temp:leftovers} in the middle.',
      text: 'Add the oil and rice for {timer:fry}. Press it flat, wait a minute, stir, and repeat.\nRice timer rings: pile it up and probe for {temp:leftovers}. Low? 1 more minute.',
      heat: hot(), cue: 'Grains separate, some turn gold, and you hear them crackle.',
      check: { temp: 'leftovers', probe: 'Into the middle of the piled-up rice.' },
      uses: [{ ing: 'neutralOil', g: by(4.5) }], timers: [{ id: 'fry', name: 'Rice', min: { 1: 5, 2: 7 } }],
      why: 'Pressing and waiting is what browns it. Constant stirring only warms it.',
      wrong: [
        { sign: 'It sticks', fix: 'Leave it 30 seconds longer, then slide the spatula under. A crust lets go by itself.' },
        { sign: 'Still in lumps', fix: 'Press each lump with the back of the spatula until it breaks.' },
      ],
    } satisfies Step] : []),
    {
      id: 'combine', part: 'Finish', hands: 'on', min: 2, pan: 'skillet', tools: ['spatula'],
      short: fried ? 'Everything back in. Pour over the sauce. Stir 1 minute, burner off.' : `${p.timer} back in. Stir the sauce, pour, bubble 1 minute, burner off.`,
      text: fried
        ? `Put the ${p.name} and vegetables back in the pan. Pour over the sauce and stir for about 1 minute, until no wet sauce is left. Burner off.`
        : `Turn back up to medium and add the ${p.name}. Stir the sauce again, pour it in and let it bubble for 1 minute. Burner off.`,
      heat: hot(), cue: fried ? 'The rice is evenly brown and the bottom of the pan is dry.' : 'The sauce goes from cloudy to clear and shiny, and coats a spoon.',
      why: fried ? 'A little sauce, added last, seasons the rice and keeps it crisp.' : 'Cornstarch sinks, and it only thickens once it bubbles.',
      wrong: fried
        ? [{ sign: 'The rice turned soggy', fix: 'Spread it flat and leave it for a minute so the water cooks off.' }, { sign: 'Patches of white rice', fix: 'Scoop from the bottom and fold over. The color evens out.' }]
        : [{ sign: 'The sauce is too thick', fix: 'Stir in a tablespoon of water at a time.' }, { sign: 'The sauce stays thin', fix: 'It has not boiled yet. Wait for bubbles in the middle of the pan.' }],
    },
    {
      id: 'taste', part: 'Finish', hands: 'on', min: 1, kind: 'taste',
      short: `Taste. Fix salt and sharpness. Stir in half the ${fresh}.`,
      text: `Taste a spoonful with a bit of everything. It should be savory, a little sweet and a little sharp.\nStir in half the ${fresh}.`,
      why: 'One tiny fix now does more than extra sauce at the table.',
      wrong: [
        { sign: 'Flat', fix: 'Add a few drops of soy sauce, stir and taste again.' },
        { sign: 'Heavy or oily', fix: 'Add a few drops of vinegar or lime.' },
        { sign: 'Too salty or harsh', fix: 'Stir in a small pinch of sugar, or a spoonful of plain rice.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 1, kind: 'plate',
      short: fried ? 'Plate it.' : 'Fluff the rice. Stir-fry beside it.', tools: ['plate'],
      text: fried ? `Pile it up and finish with the rest of the ${fresh}.` : `Fluff the rice with a fork and put it on the plate.\nSpoon the stir-fry beside it and finish with the rest of the ${fresh}.`,
      wrong: [{ sign: 'It all looks brown', fix: `Pull a few pieces of the ${veg[0].name} to the top, then add the ${fresh}.` }],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: fried ? 'Eat. Do not save it, this rice was reheated once.' : 'Eat. Leftovers in the fridge within 1 hour.',
      text: fried ? 'Sit down and eat.\nFinish it tonight. This rice was already stored and reheated once, so do not save it again.' : 'Sit down and eat.\nSpread leftovers in a shallow box, in the fridge within 1 hour. Eat by {day:3}, reheated to {temp:leftovers}.',
      wrong: [{ sign: 'It needs something', fix: 'Add a spoon of chili crisp for heat, or a squeeze of lime.' }],
    },
  ];
  const cooked = 215 + p.g * 0.78 + veg.reduce((t, v) => t + v.g, 0) * 0.8;
  return { steps, cookedG: by(Math.round(cooked / 5) * 5) };
}

export default {
  id: 'fried-rice',
  name: 'Fried Rice or Stir-Fry',
  line: 'Leftover rice fried until it crackles, or a glossy stir-fry over a fresh pot.',
  tag: 'F',
  level: 2,
  skills: ['Cooking in batches', 'Frying rice', 'Balancing a soy sauce'],
  lunch: true,
  tested: false,
  methods: ['stove'],
  serves: [1, 2],
  scaleNote: { stove: { 1: 'One generous plate.', 2: 'Two plates. Everything in the pan takes about 2 minutes longer.' } },
  works: 'A home burner cannot brown a full pan. So each part cooks alone in the same skillet, then they all meet for the last minute with the sauce. The rice stays crisp because the sauce goes in last.',
  slots: [
    { id: 'rice', label: 'Rice', options: [{ ing: 'cookedRice', note: 'Cold, up to 3 days old, chilled within an hour of cooking. Makes fried rice.' }, { ing: 'jasmineRice', note: 'No leftovers? Cook it fresh and make a stir-fry to go over it.' }] },
    { id: 'protein', label: 'Protein', options: [{ ing: 'bonelessThighs' }, { ing: 'egg', note: 'The fastest one.' }, { ing: 'shrimp' }, { ing: 'chickenBreast', note: 'Dries out sooner than thighs.' }, { ing: 'porkChop' }, { ing: 'tofu', note: 'Takes the longest to brown.' }] },
    { id: 'vegetables', label: 'Vegetables', max: 3, options: Object.entries(VEG).map(([ing, v]: [string, Veg]) => ({ ing: ing as IngredientId, note: v.note })) },
    { id: 'sauce', label: 'Sauce', options: [{ ing: 'soySauce', note: 'Savory and a little sweet.' }, { ing: 'chiliCrisp', note: 'Hot and crunchy.' }, { ing: 'fishSauce', note: 'With lime. Funky and bright.' }, { ing: 'ginger', note: 'Soy sauce with a fresh bite.' }] },
    { id: 'fresh', label: 'Fresh at the end', options: [{ ing: 'scallion' }, { ing: 'cilantro' }, { ing: 'basil' }, { ing: 'mint' }] },
  ],
  make,
  plating: ['One pile in the middle, taller than it is wide.', 'A few bright vegetables pulled to the top.', 'The browned pieces facing up.', 'Something green over everything, last.'],
  // Read as search extracts. The pages themselves could not be opened from where this was written.
  sources: [
    { name: 'Well Plated: Chicken Fried Rice', url: 'https://www.wellplated.com/chicken-fried-rice/' },
    { name: "America's Test Kitchen: Thai-Style Curried Chicken Fried Rice", url: 'https://www.americastestkitchen.com/recipes/312-thai-style-curried-chicken-fried-rice' },
    { name: 'Love and Lemons: Easy Fried Rice', url: 'https://www.loveandlemons.com/fried-rice/' },
    { name: 'Feasting at Home: Jasmine Rice', url: 'https://www.feastingathome.com/jasmine-rice/' },
    { name: 'Utah State University Extension: How Long Can Cooked Rice Sit Out', url: 'https://extension.usu.edu/answers/articles/how-long-can-cooked-rice-sit-out' },
  ],
} satisfies Formula;
