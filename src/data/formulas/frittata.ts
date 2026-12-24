import type { IngredientId } from '../ingredients.ts';
import type { Formula, Heat, Picks, Step } from '../types.ts';

interface Veg { name: string; g: number; cut: string; prep: string; /** When it goes in, counted back from the end. */ left: 7 | 5 | 2; note?: string }
const VEG = {
  spinach: { name: 'spinach', g: 90, cut: 'whole leaves', prep: 'Rinse the spinach and shake it dry.', left: 2, note: 'Shrinks to a few spoonfuls. Leave no puddle in the pan.' },
  mushrooms: { name: 'mushrooms', g: 150, cut: '¼ inch slices', prep: 'Slice the mushrooms ¼ inch thick.', left: 7 },
  redPepper: { name: 'pepper', g: 140, cut: '½ inch squares', prep: 'Cut the pepper into ½ inch squares.', left: 7 },
  onion: { name: 'onion', g: 100, cut: 'thin slices', prep: 'Peel, halve and thinly slice the onion.', left: 7, note: 'Sweet, and good with anything else here.' },
  zucchini: { name: 'zucchini', g: 150, cut: '¼ inch half moons', prep: 'Halve the zucchini lengthwise. Slice ¼ inch thick.', left: 5 },
  broccoli: { name: 'broccoli', g: 130, cut: '½ inch florets', prep: 'Chop the broccoli into ½ inch florets.', left: 7, note: 'Cut it small, or the eggs set around raw stems.' },
  asparagus: { name: 'asparagus', g: 130, cut: '½ inch lengths', prep: 'Cut the asparagus into ½ inch lengths.', left: 5 },
  cabbage: { name: 'cabbage', g: 130, cut: 'thin ribbons', prep: 'Slice the cabbage into thin ribbons.', left: 7 },
  carrot: { name: 'carrots', g: 110, cut: 'very thin coins', prep: 'Peel the carrots and slice into very thin coins.', left: 7 },
  peas: { name: 'peas', g: 90, cut: 'straight from the freezer', prep: 'Keep the peas frozen.', left: 2 },
  kale: { name: 'kale', g: 80, cut: 'thin ribbons, no stems', prep: 'Pull out the kale stems. Slice the leaves thin.', left: 5 },
  cherryTomatoes: { name: 'tomatoes', g: 100, cut: 'halved', prep: 'Cut the tomatoes in half.', left: 5, note: 'Cook them until their juice is gone, or the eggs turn wet.' },
} satisfies Partial<Record<IngredientId, Veg>>;

const CHEESE = {
  cheddar: { name: 'cheddar', g: 30, cut: '¼ inch cubes', prep: 'Cut the cheddar into ¼ inch cubes.' },
  feta: { name: 'feta', g: 35, cut: 'crumbled', prep: 'Crumble the feta with your fingers.' },
  parmesan: { name: 'Parmesan', g: 25, cut: 'finely grated', prep: 'Finely grate the Parmesan.' },
  pecorino: { name: 'Pecorino', g: 20, cut: 'finely grated', prep: 'Finely grate the Pecorino.' },
};
const HERB = {
  chives: { name: 'chives', g: 3, cut: 'finely sliced', prep: 'Slice the chives finely.' },
  parsley: { name: 'parsley', g: 7.5, cut: 'chopped', prep: 'Chop the parsley leaves.' },
  basil: { name: 'basil', g: 7.5, cut: 'torn', prep: 'Tear the basil.' },
  dill: { name: 'dill', g: 5, cut: 'chopped', prep: 'Chop the dill, thick stems off.' },
  scallion: { name: 'scallions', g: 15, cut: 'thinly sliced', prep: 'Slice the scallions thin.' },
};
const SIDE = {
  arugula: { name: 'arugula', it: 'it', g: 30, cut: 'whole leaves', prep: 'toss the arugula' },
  cucumber: { name: 'cucumber', it: 'it', g: 100, cut: 'thin slices', prep: 'slice the cucumber thin and toss it' },
  cherryTomatoes: { name: 'tomatoes', it: 'them', g: 100, cut: 'halved', prep: 'halve the tomatoes and toss them' },
  cabbage: { name: 'cabbage', it: 'it', g: 70, cut: 'shredded very thin', prep: 'shred the cabbage very thin and toss it' },
};

const join = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const pick = <T extends string>(picks: Picks, slot: string, first: T) => (picks[slot]?.length ? picks[slot] : [first]) as [T, ...T[]];
const by = (g: number) => ({ 1: g, 2: g * 2 });
const heat = (level: 'medium' | 'medium-low' | 'low', flame: string): Heat => ({ on: 'burner', burner: 'front-left', level, flame });
const LOW = heat('low', 'The smallest flame that stays lit');

function make(picks: Picks) {
  const ids = pick<keyof typeof VEG>(picks, 'fillings', 'spinach');
  const share = [1, 0.55, 0.4][ids.length - 1];
  const veg = ids.map(ing => ({ ing, ...(VEG[ing] as Veg) })).map(v => ({ ...v, g: Math.round((v.g * share) / 5) * 5 }));
  const cid = pick<keyof typeof CHEESE>(picks, 'cheese', 'cheddar')[0];
  const hid = pick<keyof typeof HERB>(picks, 'herb', 'chives')[0];
  const sid = pick<keyof typeof SIDE>(picks, 'side', 'arugula')[0];
  const [cheese, herb, side] = [CHEESE[cid], HERB[hid], SIDE[sid]];
  const waves = ([7, 5, 2] as const).map(left => ({ left, names: veg.filter(v => v.left === left).map(v => v.name) })).filter(w => w.names.length);
  const later = waves.slice(1).map(w => `With ${w.left} minutes left, add the ${join(w.names)}.`).join(' ');
  const cooking = { 1: waves[0].left, 2: waves[0].left + 2 };

  const steps: Step[] = [
    {
      id: 'cut', part: 'Fillings', hands: 'on', min: { 1: 2 + veg.length, 2: 3 + veg.length },
      short: `Get the ${join(veg.map(v => v.name))} ready, in small pieces.`,
      text: veg.map(v => v.prep).join('\n'),
      tools: ['board', 'chefKnife', 'scale'], uses: veg.map(v => ({ ing: v.ing, g: by(v.g), cut: v.cut })),
      why: 'Small pieces cook through first and make neat slices later.',
      wrong: [{ sign: 'Still wet from rinsing', fix: 'Shake it hard over the sink, then blot with a paper towel. Water makes the eggs weep.' }],
    },
    {
      id: 'cheese', part: 'Fillings', hands: 'on', min: 2,
      short: `Get the ${cheese.name} and ${herb.name} ready.`,
      text: `${cheese.prep}\n${herb.prep}`,
      tools: ['board', 'chefKnife', ...(['parmesan', 'pecorino'].includes(cid) ? ['zester' as const] : [])],
      uses: [{ ing: cid, g: by(cheese.g), cut: cheese.cut }, { ing: hid, g: by(herb.g), cut: herb.cut }],
      wrong: [{ sign: 'The cheese is a big hard lump', fix: 'Shave it with the knife instead. Thin pieces melt in time.' }],
    },
    {
      id: 'fillings', part: 'Fillings', hands: 'on', min: cooking, pan: 'skillet', tools: ['spatula'],
      short: `Front-left, medium. Oil, ${join(waves[0].names)}, salt, {timer:veg}.${waves.slice(1).map(w => ` ${w.left} left: ${join(w.names)}.`).join('')}`,
      text: `Cook the ${join(waves[0].names)} with the oil and salt for {timer:veg}. Stir now and then.${later && `\n${later}`}`,
      heat: heat('medium', 'Flames reaching the edge of the pan, not past it'), cue: 'The sizzle turns from wet and loud to dry and quiet.',
      uses: [{ ing: 'oliveOil', g: by(4.5) }, { ing: 'kosherSalt', g: by(0.35) }], timers: [{ id: 'veg', name: 'Vegetables', min: cooking }],
      why: 'Eggs will not cook a raw vegetable or dry a wet one. That happens now.',
      wrong: [
        { sign: 'There is a puddle in the pan', fix: 'Keep cooking until the water is gone. This matters more than the clock.' },
        { sign: 'Browning but still hard', fix: 'Add 2 tbsp of water, put the lid on for 1 minute, then let it dry out again.' },
      ],
    },
    {
      id: 'taste-veg', part: 'Fillings', hands: 'on', min: 1, kind: 'taste', pan: 'skillet',
      short: 'Vegetables timer: taste. Soft and well salted. Burner off.',
      text: 'Vegetables timer rings: taste a piece. It should be soft, and good enough to eat on its own.\nTurn the burner off.',
      why: 'This is your last taste before raw egg goes in.',
      wrong: [
        { sign: 'Flat', fix: 'Add a small pinch of salt and stir. Bland filling makes a bland frittata.' },
        { sign: 'Still firm', fix: 'Burner back on for 2 more minutes, then taste again.' },
      ],
    },
    {
      id: 'beat', part: 'Eggs', hands: 'on', min: 2, tools: ['bowl', 'whisk'],
      short: { 1: 'Beat 3 eggs with the milk, salt, pepper and half the herbs.', 2: 'Beat 6 eggs with the milk, salt, pepper and half the herbs.' },
      text: {
        1: `Crack 3 eggs into the large bowl. Add the milk, salt, pepper and half the ${herb.name}.\nBeat until no streaks of white are left.`,
        2: `Crack 6 eggs into the large bowl. Add the milk, salt, pepper and half the ${herb.name}.\nBeat until no streaks of white are left.`,
      },
      uses: [{ ing: 'egg', g: by(150) }, { ing: 'milk', g: by(15) }, { ing: 'kosherSalt', g: by(0.7) }, { ing: 'blackPepper', g: by(0.3) }],
      why: 'A little milk keeps the eggs tender. More would make them watery.',
      wrong: [
        { sign: 'A piece of shell fell in', fix: 'Scoop it out with a bigger piece of shell. It draws the small one in.' },
        { sign: 'It is very foamy', fix: 'Stop beating and wait a minute. Foam cooks into a dry, spongy top.' },
      ],
    },
    {
      id: 'pour', part: 'Eggs', hands: 'on', min: 2, pan: 'skillet', tools: ['spatula'],
      short: 'Medium-low. Butter, then eggs over the vegetables. Pull in the edges for a minute.',
      text: 'Burner to medium-low. Melt the butter around the vegetables, then pour in the eggs.\nFor 1 minute, pull the set edges in and let raw egg run behind them.',
      heat: heat('medium-low', 'Flames about halfway to the edge of the pan'), cue: 'The edge sets pale yellow. It should whisper, not crackle.',
      uses: [{ ing: 'butter', g: by(4.7) }],
      why: 'Moving the first set egg inward cooks the middle without burning the bottom.',
      wrong: [
        { sign: 'It crackles and browns at once', fix: 'The pan is too hot. Lift it off the flame for 20 seconds and turn the knob down.' },
        { sign: 'All the vegetables slid to one side', fix: 'Nudge them back with the spatula now, while the egg is loose.' },
      ],
    },
    {
      id: 'cover', part: 'Eggs', hands: 'on', min: 1, pan: 'skillet',
      short: `${cheese.name[0].toUpperCase()}${cheese.name.slice(1)} on top. Lid on, low, {timer:eggs}.`,
      text: `Scatter the ${cheese.name} over the top.\nLid on, burner down to low, {timer:eggs}.`,
      heat: LOW, cue: 'Steam beads inside the glass, and the edge puffs slightly.',
      timers: [{ id: 'eggs', name: 'Eggs', min: { 1: 4, 2: 9 } }],
      why: 'The lid traps steam, which sets the top. No oven and no flipping.',
      wrong: [
        { sign: 'The flame goes out on low', fix: 'Turn the knob off, wait a minute, light it again and set it a little higher.' },
        { sign: 'No lid that fits', fix: 'Use a big flat plate or a baking sheet. Lift it with mitts.' },
      ],
    },
    {
      id: 'side', part: 'Side', hands: 'on', min: { 1: 3, 2: 8 },
      short: `Wash the egg bowl, spatula and your hands. Dress the ${side.name}.`,
      text: `With hot soapy water, wash the egg bowl, whisk, spatula, counter and hands.\nThen ${side.prep} with the oil, a squeeze of lemon and the salt.`,
      tools: ['bowl', 'board', 'chefKnife'],
      uses: [{ ing: sid, g: by(side.g), cut: side.cut }, { ing: 'oliveOil', g: by(4.5) }, { ing: 'lemon', g: by(30), cut: 'a quarter each, squeezed', eaten: 0.35 }, { ing: 'kosherSalt', g: by(0.35) }],
      why: 'Eggs and cheese are rich. Something cold and sharp beside them wakes them up.',
      wrong: [
        { sign: 'It tastes too sharp', fix: 'Add a few more drops of oil and toss again.' },
        { sign: 'The Eggs timer rings before you finish', fix: 'See to the eggs first. The side can wait, they cannot.' },
      ],
    },
    {
      id: 'check', part: 'Eggs', hands: 'on', min: 2, pan: 'skillet', tools: ['thermometer', 'spatula'],
      short: { 1: 'Eggs timer: fold in half, probe for {temp:eggDish}. Low? Lid on, 1 more minute.', 2: 'Eggs timer: middle needs {temp:eggDish}. Low? Lid on, 2 more minutes.' },
      text: {
        1: 'Eggs timer rings: fold it in half with the spatula. Probe the middle for {temp:eggDish}.\nLow, or wet inside? Lid on, 1 more minute, check again.',
        2: 'Eggs timer rings: probe the middle for {temp:eggDish}.\nLow, or still wet on top? Lid on, 2 more minutes, check again.',
      },
      heat: LOW, cue: 'The top is set and matte. The center trembles like firm jelly when you shake the pan.',
      check: { temp: 'eggDish', probe: 'Slide the tip in at a slant, into the thickest part of the middle. Do not touch the pan.' },
      why: 'The middle is always last. Checked now, it stays creamy and is still safe.',
      wrong: [
        { sign: 'The bottom is brown but the top is loose', fix: 'Turn the burner off and leave the lid on for 3 minutes. The trapped steam finishes it. Then check again.' },
        { sign: 'It tears when you fold it', fix: 'Fold it anyway and press it together. The melted cheese holds it.' },
      ],
    },
    {
      id: 'rest', part: 'Eggs', hands: 'off', min: 2, pan: 'skillet', tools: ['spatula', 'board'],
      short: { 1: 'Burner off, 1 minute. Loosen, slide out.', 2: 'Burner off, 2 minutes. Loosen, slide onto the clean board, cut in wedges.' },
      text: {
        1: 'Burner off. Wait 1 minute, run the spatula around the edge, and slide it onto the plate.',
        2: 'Burner off. Wait 2 minutes, run the spatula around the edge, and slide it onto a clean board.\nCut into four wedges.',
      },
      why: 'It shrinks as it cools and lets go. Never cut in the pan, a knife ruins the coating.',
      wrong: [
        { sign: 'It sticks in one spot', fix: 'Put the lid on for 1 minute with the burner off. Steam loosens it.' },
        { sign: 'It breaks coming out', fix: 'Push the pieces together and cover the crack with herbs.' },
      ],
    },
    {
      id: 'taste', part: 'Eggs', hands: 'on', min: 1, kind: 'taste',
      short: 'Taste a corner of egg with some of the side.',
      text: `Taste a corner with a bit of the ${side.name}. The egg should be soft and savory, and the ${side.name} sharp.`,
      why: 'Taste them together, because that is how you will eat them.',
      wrong: [
        { sign: 'Flat', fix: 'Put a tiny pinch of salt on top while it is hot.' },
        { sign: 'Heavy', fix: 'Squeeze a few more drops of lemon over everything.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 1, kind: 'plate', tools: ['plate'],
      short: 'Side next to it, herbs on top, bread.',
      text: `Put the ${side.name} beside the eggs, scatter over the rest of the ${herb.name}, and add the bread.`,
      uses: [{ ing: 'crustyBread', g: by(40) }],
      wrong: [{ sign: 'Dressing runs under the eggs', fix: `Lift the ${side.name} out with your fingers and leave the liquid in the bowl.` }],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: 'Eat. Leftovers in the fridge within 2 hours, good cold.',
      text: 'Sit down and eat while it is warm.\nLeftovers go in the fridge within 2 hours. They are good cold. Eat by {day:3}.',
      wrong: [{ sign: 'The inside looks wet', fix: 'If it reached {temp:eggDish} it is safe. That may be melted cheese or juice from the vegetables. If you did not check, cook it 2 more minutes.' }],
    },
  ];
  const cooked = 150 * 0.93 + 15 + cheese.g + veg.reduce((t, v) => t + v.g * (v.ing === 'spinach' ? 0.4 : 0.7), 0) + side.g + 40 + 20;
  return { steps, cookedG: by(Math.round(cooked / 5) * 5) };
}

export default {
  id: 'frittata',
  name: 'Omelet or Frittata',
  line: 'Soft eggs and melted cheese around whatever vegetables need using, with a sharp little salad.',
  tag: 'F',
  level: 1,
  skills: ['Cooking eggs gently', 'Cooking the water out of vegetables', 'Finishing under a lid'],
  lunch: true,
  tested: false,
  methods: ['stove'],
  serves: [1, 2],
  scaleNote: { stove: { 1: 'Three eggs make a thin round that you fold in half, like an omelet.', 2: 'Six eggs make a thick frittata, cut into wedges. It needs about twice as long under the lid.' } },
  works: 'Vegetables hold a lot of water, so they cook first until the pan is dry. The eggs start on medium-low to set the edge, then finish on low under a lid. Steam sets the top before the bottom can brown, so you need no oven.',
  slots: [
    { id: 'fillings', label: 'Fillings', max: 3, options: Object.entries(VEG).map(([ing, v]: [string, Veg]) => ({ ing: ing as IngredientId, note: v.note })) },
    { id: 'cheese', label: 'Cheese', options: [{ ing: 'cheddar', note: 'Melts into soft pockets.' }, { ing: 'feta', note: 'Salty, and holds its shape.' }, { ing: 'parmesan' }, { ing: 'pecorino', note: 'The saltiest one.' }] },
    { id: 'herb', label: 'Herb', options: [{ ing: 'chives' }, { ing: 'parsley' }, { ing: 'basil', note: 'Best with tomatoes or zucchini.' }, { ing: 'dill', note: 'Best with feta.' }, { ing: 'scallion' }] },
    { id: 'side', label: 'Fresh on the side', options: [{ ing: 'arugula' }, { ing: 'cucumber' }, { ing: 'cherryTomatoes' }, { ing: 'cabbage', note: 'Crunchy. Slice it as thin as you can.' }] },
  ],
  make,
  plating: ['Eggs on one side of the plate, best side up.', 'The salad beside them, loose and high.', 'Bread leaning against the edge.', 'Herbs over the eggs, last.'],
  reheat: ['Best cold or at room temperature. To reheat, put it in the skillet with 1 tbsp of water, lid on, over low heat, until the middle reaches {temp:leftovers}.', 'Add fresh lemon and something crunchy that day.'],
  // Read as search extracts. The pages themselves could not be opened from where this was written.
  sources: [
    { name: 'Cookie and Kate: How to Make Frittatas (Stovetop or Baked)', url: 'https://www.cookieandkate.com/best-frittata-recipe/' },
    { name: 'Eat Healthy 365: Easy Stovetop Frittata', url: 'https://eathealthy365.com/easy-stovetop-frittata/' },
    { name: 'Pennington Biomedical Research Center: Stovetop Frittata', url: 'https://www.pbrc.edu/research-and-faculty/core-services/metabolic_kitchen/entrees/stovetop-frittata.aspx' },
    { name: 'Williams Sonoma: Frittata with Zucchini', url: 'https://www.williams-sonoma.com/m/recipe/frittata-with-zucchini.amp.html' },
    { name: 'University of Nebraska-Lincoln: Food Safety Tips for Electric Air Fryers, temperature table', url: 'https://food.unl.edu/free-resources/newsletters/food-safety-tips-electric-air-fryers' },
  ],
} satisfies Formula;
