import type { IngredientId } from '../ingredients.ts';
import type { ToolId } from '../kitchen.ts';
import type { Formula, Heat, Picks, Problem, Step, Use } from '../types.ts';

const PASTA = {
  spaghetti: { name: 'spaghetti', min: 8, lift: 'tongs', wrong: { sign: 'The ends stick out of the water', fix: 'Wait 30 seconds, then press them under with the spoon as they soften.' } },
  rigatoni: { name: 'rigatoni', min: 11, lift: 'slottedSpoon', wrong: { sign: 'The tubes sink and stick', fix: 'Stir along the bottom for the first minute. After that once in a while is enough.' } },
} satisfies Partial<Record<IngredientId, { name: string; min: number; lift: ToolId; wrong: Problem }>>;
const LIFT = { tongs: 'tongs', slottedSpoon: 'the slotted spoon' };

interface Veg { name: string; g: number; cut: string; prep: string; /** When it goes in, counted back from the end. */ left: 6 | 4 | 2; note?: string }
const VEG = {
  spinach: { name: 'spinach', g: 100, cut: 'whole leaves', prep: 'Rinse the spinach and shake it dry.', left: 2 },
  kale: { name: 'kale', g: 90, cut: 'ribbons, no stems', prep: 'Pull out the kale stems, slice the leaves.', left: 4 },
  broccoli: { name: 'broccoli', g: 150, cut: '1 inch florets', prep: 'Cut the broccoli into 1 inch florets.', left: 6 },
  zucchini: { name: 'zucchini', g: 170, cut: '¼ inch half moons', prep: 'Halve the zucchini the long way, slice ¼ inch thick.', left: 6 },
  mushrooms: { name: 'mushrooms', g: 170, cut: '¼ inch slices', prep: 'Slice the mushrooms ¼ inch thick.', left: 6, note: 'Best with garlic and oil.' },
  cherryTomatoes: { name: 'cherry tomatoes', g: 150, cut: 'halved', prep: 'Cut the cherry tomatoes in half.', left: 4, note: 'They melt into a light sauce of their own.' },
  redPepper: { name: 'pepper', g: 150, cut: '¼ inch strips', prep: 'Cut the pepper into ¼ inch strips.', left: 6 },
  asparagus: { name: 'asparagus', g: 150, cut: '1 inch lengths', prep: 'Cut the asparagus into 1 inch lengths.', left: 4 },
  cabbage: { name: 'cabbage', g: 150, cut: 'thin ribbons', prep: 'Slice the cabbage into thin ribbons.', left: 6, note: 'Turns sweet as it browns.' },
  carrot: { name: 'carrots', g: 120, cut: 'thin coins', prep: 'Peel the carrots and slice into thin coins.', left: 6 },
  arugula: { name: 'arugula', g: 60, cut: 'whole leaves', prep: 'Rinse the arugula and shake it dry.', left: 2, note: 'Peppery. Good with tuna.' },
  peas: { name: 'peas', g: 100, cut: 'straight from the freezer', prep: 'Keep the peas frozen.', left: 2 },
} satisfies Partial<Record<IngredientId, Veg>>;

interface Base {
  part: string; prep: string; /** Grams of beans, since tuna brings its own protein. */ beans: number;
  text: (beans: string) => string; short: string; cue: string; level: 'medium' | 'low'; uses: Use[];
  taste: string; finish: string; finishShort: string; last: Use[]; good: string; wrong: Problem; heavy: string;
}
const lemon: Use = { ing: 'lemon', g: 45, cut: 'half squeezed, a little peel grated first', eaten: 0.35 };
const BASE = {
  tuna: {
    part: 'Tuna and capers', prep: 'Slice the garlic thin. Drain the tuna and the capers.', beans: 80, level: 'low',
    text: b => `Burner to low. Add the oil, garlic and pepper flakes and stir for 1 minute.\nAdd the tuna in big flakes, the capers and the ${b}. Leave on low.`, short: 'Low. Oil, garlic, flakes, 1 minute. Tuna, capers and beans in.',
    cue: 'The garlic smells sweet and stays pale.', uses: [{ ing: 'oliveOil', g: 6.75 }, { ing: 'garlic', g: 10, cut: 'thinly sliced' }, { ing: 'chiliFlakes', g: 0.4 }, { ing: 'tuna', g: 110, cut: 'drained, in big flakes' }, { ing: 'capers', g: 6, cut: 'drained' }],
    taste: 'salty and savory, a bit strong', finish: 'Add the lemon juice and a little grated peel', finishShort: 'lemon juice and peel', last: [lemon], good: 'briny, lemony and a little hot',
    wrong: { sign: 'The tuna breaks to crumbs', fix: 'Stop stirring and fold instead. It still tastes good.' }, heavy: 'Squeeze in a few more drops of lemon.',
  },
  garlic: {
    part: 'Garlic and oil', prep: 'Slice the garlic as thin as you can.', beans: 125, level: 'low',
    text: b => `Burner to low. Add the oil, garlic and pepper flakes. Stir for 2 minutes, until the garlic is pale gold.\nAdd the ${b} and leave on low.`, short: 'Low. Oil, garlic, flakes, 2 minutes to pale gold. Beans in.',
    cue: 'Tiny bubbles around the garlic, and a sweet smell. Pale gold, never brown.', uses: [{ ing: 'oliveOil', g: 11.25 }, { ing: 'garlic', g: 15, cut: 'thinly sliced' }, { ing: 'chiliFlakes', g: 0.4 }],
    taste: 'sweet from the garlic, and well salted', finish: 'Add the Parmesan, lemon juice and a little grated peel', finishShort: 'Parmesan, lemon juice and peel', last: [{ ing: 'parmesan', g: 20, cut: 'finely grated' }, lemon], good: 'garlicky, glossy and bright',
    wrong: { sign: 'The garlic went dark brown', fix: 'It is bitter now. Scoop it out, keep the oil, and start 2 new cloves on low.' }, heavy: 'Squeeze in a few more drops of lemon.',
  },
  tomatoes: {
    part: 'Tomato', prep: 'Slice the garlic thin. Crush the tomatoes in a bowl with your hand.', beans: 125, level: 'medium',
    text: b => `Skillet back to medium. Add the oil and garlic and stir for 1 minute. Pour in the tomatoes and salt, then the ${b}.\nLet it bubble.`, short: 'Medium. Oil and garlic, 1 minute. Tomatoes, salt and beans in. Let it bubble.',
    cue: 'Steady, lazy bubbles. The sauce thickens until a spoon leaves a trail.', uses: [{ ing: 'oliveOil', g: 9 }, { ing: 'garlic', g: 10, cut: 'thinly sliced' }, { ing: 'tomatoes', g: 200, cut: 'crushed by hand' }, { ing: 'kosherSalt', g: 0.7 }],
    taste: 'sweet and rounded, not raw or tinny', finish: 'Stir in the Parmesan', finishShort: 'Parmesan', last: [{ ing: 'parmesan', g: 20, cut: 'finely grated' }], good: 'sweet, savory and lightly sharp',
    wrong: { sign: 'It spits', fix: 'Turn it down a little and rest the lid on, tilted.' }, heavy: 'Stir in more herbs, or a few drops of vinegar.',
  },
} satisfies Partial<Record<IngredientId, Base>>;
const HERB = { parsley: ['parsley', 'chopped', 'Chop'], basil: ['basil', 'torn', 'Tear'], dill: ['dill', 'chopped', 'Chop'], mint: ['mint', 'torn', 'Tear'] } as const;

const join = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const pick = <T extends string>(picks: Picks, slot: string, first: T) => (picks[slot]?.length ? picks[slot] : [first]) as [T, ...T[]];
const by = (g: number) => ({ 1: g, 2: g * 2 });
const forBoth = (uses: Use[]): Use[] => uses.map(u => ({ ...u, g: by(u.g as number) }));
const heat = (level: 'medium' | 'low'): Heat => ({ on: 'burner', burner: 'front-left', level, flame: level === 'low' ? 'Small flames, well inside the edge of the pan' : 'Flames reaching the edge of the pan, not past it' });
const boil: Heat = { on: 'burner', burner: 'front-right', level: 'high', flame: 'Full flame, spread under the whole pot' };

function make(picks: Picks) {
  const sid = pick<keyof typeof PASTA>(picks, 'pasta', 'spaghetti')[0];
  const pasta = PASTA[sid];
  const bid = pick<keyof typeof BASE>(picks, 'base', 'tuna')[0];
  const base: Base = BASE[bid];
  const beanId = pick<'whiteBeans' | 'chickpeas'>(picks, 'beans', 'whiteBeans')[0];
  const beans = beanId === 'chickpeas' ? 'chickpeas' : 'beans';
  const ids = pick<keyof typeof VEG>(picks, 'vegetables', 'spinach');
  const share = ids.length > 1 ? 0.55 : 1;
  const veg = ids.map(ing => ({ ing, ...(VEG[ing] as Veg) })).map(v => ({ ...v, g: Math.round((v.g * share) / 5) * 5 }));
  const hid = pick<keyof typeof HERB>(picks, 'herb', 'parsley')[0];
  const [herb, herbCut, herbDo] = HERB[hid];
  const waves = ([6, 4, 2] as const).map(left => ({ left, names: veg.filter(v => v.left === left).map(v => v.name) })).filter(w => w.names.length);
  const later = waves.slice(1).map(w => `With ${w.left} minutes left, add the ${join(w.names)}.`).join(' ');
  const cooking = { 1: waves[0].left, 2: waves[0].left + 2 };

  const steps: Step[] = [
    {
      id: 'water', part: 'Pasta', hands: 'on', min: 2, pan: 'aluminumPot',
      short: { 1: '2 quarts of water, front-right, high, covered.', 2: '3 quarts of water, front-right, high, covered.' },
      text: {
        1: 'Fill the big pot with 2 quarts (8 cups) of water.\nCover it and bring it to a boil on the front-right burner while you cut and cook.',
        2: 'Fill the big pot with 3 quarts (12 cups) of water.\nCover it and bring it to a boil on the front-right burner while you cut and cook.',
      },
      heat: boil, cue: 'It rumbles after about 8 to 12 minutes, then rolls all over the surface.',
      why: 'Water is the slowest thing tonight, so it starts first.',
      wrong: [
        { sign: 'No lid for the pot', fix: 'Lay a baking sheet across the top. Lift it off with mitts.' },
        { sign: 'It boils before you are ready', fix: 'Turn it down to low and leave it covered. It comes back in a minute.' },
      ],
    },
    {
      id: 'cut', part: 'Vegetables', hands: 'on', min: { 1: 2 + veg.length, 2: 3 + veg.length * 2 },
      short: `Get the ${join(veg.map(v => v.name))} ready. Slice the garlic.`,
      text: `${veg.map(v => v.prep).join(' ')}\n${base.prep}`,
      tools: ['board', 'chefKnife', ...(bid === 'garlic' ? [] : ['canOpener' as const]), ...(bid === 'tomatoes' ? ['bowl' as const] : [])],
      uses: veg.map(v => ({ ing: v.ing, g: by(v.g), cut: v.cut })),
      wrong: [
        { sign: 'Garlic skin will not come off', fix: 'Press the clove with the flat side of the knife until it cracks. The skin slips off.' },
        ...(bid === 'tomatoes' ? [{ sign: 'You have half a can left over', fix: 'Put it in a lidded box, not the can. Fridge for 3 days, or freeze it.' }] : [{ sign: 'Pieces are different sizes', fix: 'Cut the big ones again so they finish together.' }]),
      ],
    },
    {
      id: 'fresh', part: 'Finish', hands: 'on', min: 2, tools: ['colander', 'board', 'chefKnife', ...(bid === 'tuna' ? [] : ['zester' as const])],
      short: `Drain the ${beans}. ${herbDo} the ${herb}.${bid === 'tuna' ? ' Halve the lemon.' : ' Grate the Parmesan.'}`,
      text: `Drain and rinse the ${beans}. ${herbDo} the ${herb}.\n${bid === 'tuna' ? 'Cut the lemon in half.' : bid === 'garlic' ? 'Grate the Parmesan and cut the lemon in half.' : 'Grate the Parmesan.'}`,
      uses: [{ ing: beanId, g: by(base.beans), cut: 'drained and rinsed' }, { ing: hid, g: by(7.5), cut: herbCut }],
      why: 'The end goes fast, so the finishing things wait by the stove.',
      wrong: [{ sign: 'You have beans left over', fix: 'Box them in the fridge and eat them within 3 days, in a salad or soup.' }],
    },
    {
      id: 'crumbs', part: 'Crumbs', hands: 'on', min: 4, pan: 'skillet', tools: ['woodenSpoon', 'smallBowl'],
      short: 'Skillet, front-left, medium. Oil and crumbs, stir to gold, 2 to 3 minutes. Tip out.',
      text: 'Put the oil and breadcrumbs in the skillet and stir all the time, 2 to 3 minutes, until gold.\nTip them into the small bowl.',
      heat: heat('medium'), cue: 'They smell like toast and turn the color of a biscuit.',
      uses: [{ ing: 'oliveOil', g: by(3) }, { ing: 'panko', g: by(10) }],
      why: 'Crunch on top is what makes a soft bowl of pasta interesting to the last bite.',
      wrong: [
        { sign: 'Nothing happens, then they darken fast', fix: 'That is normal. Tip them out the moment they are gold, the hot pan keeps cooking them.' },
        { sign: 'They burned', fix: 'Throw them out, wipe the pan and start again. Burned crumbs taste bitter.' },
      ],
    },
    {
      id: 'veg', part: 'Vegetables', hands: 'on', min: cooking, pan: 'skillet', tools: ['woodenSpoon'],
      short: `Oil, ${join(waves[0].names)}, salt, {timer:veg}.${waves.slice(1).map(w => ` ${w.left} left: ${join(w.names)}.`).join('')}`,
      text: `In the same skillet, cook the ${join(waves[0].names)} with the oil and salt for {timer:veg}. Stir now and then.${later && `\n${later}`}`,
      heat: heat('medium'), cue: 'A steady sizzle, bright color, and a few brown edges.',
      uses: [{ ing: 'oliveOil', g: by(3) }, { ing: 'kosherSalt', g: by(bid === 'tuna' ? 0.35 : 0.7) }], timers: [{ id: 'veg', name: 'Vegetables', min: cooking }],
      why: 'Browning them first gives the sauce most of its flavor.',
      wrong: [
        { sign: 'Browning but still hard', fix: 'Add a splash of water, put the lid on for 1 minute, then take it off.' },
        { sign: 'The water boils already', fix: 'Leave it covered and turn it low. The pasta goes in next.' },
      ],
    },
    {
      id: 'pasta', part: 'Pasta', hands: 'on', min: 1, pan: 'aluminumPot', tools: ['woodenSpoon', 'scale'],
      short: `Vegetables timer: skillet to low. Salt and ${pasta.name} into the boiling water, {timer:pasta}.`,
      text: `Vegetables timer rings: turn the skillet to low.\nWhen the water boils hard, add the salt and ${pasta.name} for {timer:pasta}. Stir for the first minute.`,
      heat: boil, cue: 'Big rolling bubbles that come back within a minute of adding the pasta.',
      uses: [{ ing: 'kosherSalt', g: { 1: 14, 2: 21 }, eaten: 0.05 }, { ing: sid, g: by(80) }], timers: [{ id: 'pasta', name: 'Pasta', min: pasta.min }],
      why: 'Salted water is the only chance to season the pasta itself.',
      wrong: [pasta.wrong, { sign: 'It foams up', fix: 'Turn the flame down a little and stir. Leave the lid off.' }],
    },
    {
      id: 'base', part: base.part, hands: 'on', min: 3, pan: 'skillet', tools: ['woodenSpoon'],
      short: base.short.replace(/[Bb]eans/, w => (beans === 'beans' ? w : w === 'Beans' ? 'Chickpeas' : 'chickpeas')),
      text: base.text(beans), heat: heat(base.level), cue: base.cue, uses: forBoth(base.uses),
      why: bid === 'tomatoes' ? 'A few minutes of bubbling cooks off the tinny taste.' : 'Garlic burns in seconds on high heat. On low it turns sweet.',
      wrong: [base.wrong, { sign: 'It looks dry', fix: 'Add a ladle of the pasta water. That is what it is for.' }],
    },
    {
      id: 'taste-sauce', part: base.part, hands: 'on', min: pasta.min - 4, kind: 'taste',
      short: 'Taste the sauce. Clear up while the pasta cooks.',
      text: `Taste a spoonful of the sauce. It should be ${base.taste}.\nClear up until the pasta is ready.`,
      why: 'The pasta will soak up flavor, so the sauce should taste a bit too strong now.',
      wrong: [
        { sign: 'Flat', fix: bid === 'tuna' ? 'Add a few more capers. They bring salt and sharpness.' : 'Add a small pinch of salt, stir and taste again.' },
        { sign: bid === 'tomatoes' ? 'Sharp or sour' : 'Too salty', fix: bid === 'tomatoes' ? 'Add a pinch of sugar.' : 'Leave it. Use a little plain hot water instead of pasta water at the end.' },
      ],
    },
    {
      id: 'toss', part: 'Finish', hands: 'on', min: 3, pan: 'skillet', tools: ['ladle', pasta.lift, 'mitts'],
      short: { 1: 'Pasta timer: skillet to medium. Pasta and ⅓ cup of its water in. Toss 2 minutes.', 2: 'Pasta timer: skillet to medium. Pasta and ⅔ cup of its water in. Toss 2 minutes.' },
      text: {
        1: `Pasta timer rings: turn the skillet to medium. Lift the pasta in with ${LIFT[pasta.lift]} and add ⅓ cup of its water.\nToss for 2 minutes. Pot burner off.`,
        2: `Pasta timer rings: turn the skillet to medium. Lift the pasta in with ${LIFT[pasta.lift]} and add ⅔ cup of its water.\nToss for 2 minutes. Pot burner off.`,
      },
      heat: heat('medium'), cue: 'The watery puddle turns into a glossy sauce that coats the pasta.',
      why: 'Starch from the pasta water holds oil and water together. That is the sauce.',
      wrong: [
        { sign: 'Bite a piece: chalky in the middle', fix: 'Add another splash of pasta water and toss for 2 more minutes.' },
        { sign: 'It looks oily', fix: 'Add 2 tbsp of pasta water and stir hard. It comes together.' },
        { sign: 'It is soupy', fix: 'Keep tossing. It thickens as it bubbles, and more as it cools.' },
      ],
    },
    {
      id: 'finish', part: 'Finish', hands: 'on', min: 1, tools: ['woodenSpoon', ...(bid === 'tomatoes' ? [] : ['zester' as const])],
      short: `Burner off. ${base.finishShort[0].toUpperCase()}${base.finishShort.slice(1)}, and half the ${herb}.`,
      text: `Turn the burner off. ${base.finish}, then half the ${herb}. Toss.`,
      uses: forBoth(base.last),
      why: bid === 'tuna' ? 'Heat dulls lemon, so it goes in last.' : 'Cheese clumps in a boiling pan. Off the heat it melts smooth.',
      wrong: [bid === 'tuna' ? { sign: 'Lemon seeds fell in', fix: 'Pick them out. Next time squeeze it through your fingers.' } : { sign: 'The cheese clumps', fix: 'Add a splash of hot pasta water and stir hard.' }],
    },
    {
      id: 'taste', part: 'Finish', hands: 'on', min: 1, kind: 'taste',
      short: `Taste. It should be ${base.good}.`,
      text: `Taste a piece of pasta with some sauce. It should be ${base.good}.`,
      wrong: [
        { sign: 'Flat', fix: 'Add a small pinch of salt, toss and taste again.' },
        { sign: 'Heavy', fix: base.heavy },
        { sign: 'Dull', fix: 'Add a pinch of pepper flakes, or the rest of the herbs.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 1, kind: 'plate', tools: [pasta.lift, 'plate'],
      short: 'Pile it up. Crumbs last.',
      text: `Pile the pasta in the middle. Scatter over the rest of the ${herb}, then the crumbs.`,
      why: 'Crumbs go soft in a minute or two, so they go on last.',
      wrong: [{ sign: 'It tightened up while you plated', fix: 'Stir in a spoonful of hot pasta water before the crumbs go on.' }],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: 'Eat now. Leftovers in the fridge within 2 hours.',
      text: 'Sit down and eat right away.\nLeftovers go in the fridge within 2 hours. Eat by {day:3}, reheated to {temp:leftovers} with a splash of water.',
      wrong: [{ sign: 'It needs something', fix: bid === 'tomatoes' ? 'Grate over a little more Parmesan.' : 'Squeeze over the last of the lemon.' }],
    },
  ];
  const cooked = 80 * 2.25 + base.beans + veg.reduce((t, v) => t + v.g * 0.65, 0) + { tuna: 145, garlic: 60, tomatoes: 190 }[bid] + 50;
  return { steps, cookedG: by(Math.round(cooked / 5) * 5) };
}

export default {
  id: 'pantry-pasta',
  name: 'Pantry Pasta',
  line: 'A glossy bowl from the cupboard, one green thing, and toasted crumbs on top.',
  tag: 'F',
  level: 1,
  skills: ['Finishing pasta in the sauce', 'Cooking garlic gently', 'Timing two pans'],
  lunch: true,
  tested: false,
  methods: ['stove'],
  serves: [1, 2],
  scaleNote: { stove: { 1: 'One big bowl.', 2: 'Two big bowls. The vegetables take 2 minutes longer.' } },
  works: 'The water starts first because it is slow. The sauce is built in a skillet while the pasta boils, and the pasta finishes in the sauce with some of its own water. The starch in that water turns oil and juice into something glossy.',
  slots: [
    { id: 'pasta', label: 'Pasta', options: [{ ing: 'spaghetti' }, { ing: 'rigatoni', note: 'Or any short shape. Cook it 1 minute less than the packet says.' }] },
    { id: 'base', label: 'Base', options: [{ ing: 'tuna', note: 'With capers and lemon. The most protein.' }, { ing: 'garlic', note: 'With good oil, Parmesan and lemon.' }, { ing: 'tomatoes', note: 'A quick sauce with Parmesan. Freeze what is left in the can.' }] },
    { id: 'vegetables', label: 'Greens and vegetables', max: 2, options: Object.entries(VEG).map(([ing, v]: [string, Veg]) => ({ ing: ing as IngredientId, note: v.note })) },
    { id: 'beans', label: 'Beans', options: [{ ing: 'whiteBeans', note: 'Soft and creamy.' }, { ing: 'chickpeas', note: 'Firmer, a little nutty.' }] },
    { id: 'herb', label: 'Herb', options: [{ ing: 'parsley' }, { ing: 'basil', note: 'Best with tomato.' }, { ing: 'dill', note: 'Best with tuna.' }, { ing: 'mint', note: 'Good with peas or zucchini.' }] },
  ],
  make,
  plating: ['Twist or pile the pasta into a tall mound in the middle.', 'Pull a few vegetables to the top.', 'Herbs over it, then the crumbs.', 'Leave the rim of the bowl clean.'],
  // Read as search extracts. The pages themselves could not be opened from where this was written.
  sources: [
    { name: "America's Test Kitchen: Aglio e Olio (Spaghetti with Garlic and Olive Oil)", url: 'https://www.americastestkitchen.com/cookscountry/recipes/11359-aglio-e-olio-spaghetti-with-garlic-and-olive-oil' },
    { name: "America's Test Kitchen: Spaghetti with Tuna and Capers", url: 'https://www.americastestkitchen.com/recipes/13625-spaghetti-with-tuna-and-capers' },
    { name: 'Budget Bytes: Spaghetti Aglio e Olio', url: 'https://www.budgetbytes.com/spaghetti-aglio-e-olio/' },
    { name: 'Feel Good Foodie: Tuna Pasta', url: 'https://feelgoodfoodie.net/recipe/tuna-pasta/' },
  ],
} satisfies Formula;
