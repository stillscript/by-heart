import type { Heat, Method, Recipe, Servings, Step } from '../types.ts';
import { washMeat } from '../parts.ts';

const hot: Heat = { on: 'burner', burner: 'front-right', level: 'medium-high', flame: 'Flames reaching almost to the edge of the pan' };
const mild: Heat = { on: 'burner', burner: 'front-left', level: 'medium', flame: 'Flames reaching halfway to the edge of the pan' };

/** The same burger in two pans: heavy metal browns in 2 minutes, the nonstick needs 3. */
const inThePan = (method: Method): Step[] => {
  const sear = method === 'sear';
  const pan = sear ? 'castIron' : 'skillet';
  const heat = sear ? hot : mild;
  return [
    {
      id: 'buns', part: 'Buns', hands: 'on', min: { 1: 2, 2: 3, 4: 5 }, method,
      short: 'Butter the cut sides. Toast them face down on medium, 1 to 2 minutes. Lift out.',
      text: 'Spread butter on the cut sides of the buns.\nLay them in the pan, butter down, on medium for 1 to 2 minutes. Lift them out.',
      pan, tools: ['spatula'], heat: sear ? { ...hot, level: 'medium', flame: mild.flame } : mild,
      cue: 'The cut sides are golden and dry, like toast.',
      uses: [
        { ing: 'burgerBuns', g: { 1: 52, 2: 104, 4: 208 }, cut: 'split open' },
        { ing: 'butter', g: { 1: 5, 2: 10, 4: 20 } },
      ],
      why: 'A toasted face keeps the sauce and juice from soaking in.',
      wrong: [
        { sign: 'They brown in patches', fix: 'Press them down lightly with the spatula for a few seconds.' },
        { sign: 'They do not all fit', fix: 'Toast them in rounds. They stay crisp while you cook the beef.' },
      ],
    },
    {
      id: 'patties', part: 'Burgers', hands: 'on', raw: true, min: sear ? 3 : 4, method,
      short: `Oil, ${sear ? 'medium-high, fan on high' : 'medium'}. Two patties in, off the foil. Wash hands, then salt, pepper. {timer:patties}.`,
      text: `Heat the oil 1 minute${sear ? ', fan on high' : ''}. Peel the top foil off 2 patties and tip them in.\nWash your hands. Then salt and pepper the tops. Leave for {timer:patties}.`,
      pan, heat,
      cue: sear ? 'A loud sizzle, and brown lace at the edges.' : 'A steady sizzle. The edges turn brown and the top starts to lose its pink.',
      uses: [
        { ing: 'neutralOil', g: { 1: 3, 2: 4.5, 4: 7 } },
        { ing: 'kosherSalt', g: { 1: 0.7, 2: 1.4, 4: 2.8 } },
        { ing: 'blackPepper', g: { 1: 0.3, 2: 0.6, 4: 1.2 } },
      ],
      timers: [{ id: 'patties', name: 'Patties', min: sear ? 2 : 3 }],
      why: 'Salt goes on now, not into the meat. Mixed in early, it makes a burger springy like sausage.',
      wrong: [
        { sign: 'No sizzle', fix: 'Leave them where they are and turn the flame up a touch. Moving them loses the crust.' },
        { sign: 'They shrink into domes', fix: 'Press them flat with the spatula for a few seconds, once, right at the start.' },
        ...(sear ? [{ sign: 'A lot of smoke', fix: 'Turn down to medium. If fat catches fire: lid on, burner off, never water.' }] : []),
      ],
    },
    {
      id: 'flip', part: 'Burgers', hands: 'on', min: sear ? 2 : 3, method,
      short: 'Patties timer: flip both, cheese on one. 1 to 2 minutes. Probe both from the side: {temp:ground}.',
      text: 'Patties timer rings: flip both. Lay the cheese on one. Cook 1 to 2 minutes more.\nProbe each one from the side. Safe minimum {temp:ground}. Low? 1 more minute.',
      pan, tools: ['spatula', 'thermometer'], heat,
      cue: 'Deep brown on top with crisp edges, and the cheese sags over the sides.',
      uses: [{ ing: 'americanCheese', g: { 1: 20, 2: 40, 4: 80 } }],
      check: { temp: 'ground', probe: 'Lift the patty on the spatula and slide the probe in from the side, to the very middle.' },
      why: 'Grinding mixes germs from the surface through the meat, so the middle has to get hot too.',
      wrong: [
        { sign: 'It tears when you flip it', fix: 'It is not ready. Give it 30 more seconds, then slide the spatula right underneath.' },
        { sign: 'It reads low', fix: 'Leave it in for 1 more minute, wash the probe, and check again.' },
      ],
    },
    {
      id: 'rounds', part: 'Burgers', hands: 'on', min: { 1: 1, 2: 6, 4: 18 }, method, servings: [2, 4],
      short: `Stack on a clean plate. Repeat: two in, wash hands, salt, ${sear ? '2' : '3'} minutes, flip, cheese, probe {temp:ground}. Burner off.`,
      text: `Stack the pair on a clean plate. Repeat, 2 at a time: patties in, wash hands, salt, ${sear ? '2' : '3'} minutes, flip, cheese, 1 to 2 minutes.\nEach one to {temp:ground}. Then burner off.`,
      pan, tools: ['spatula', 'thermometer', 'plate'], heat,
      cue: 'The same steady sizzle each time.',
      why: 'Two at a time keeps the pan hot. A full pan steams them grey.',
      wrong: [
        { sign: 'The bits in the pan turn black', fix: 'Wipe the pan with a folded paper towel, held in tongs, between rounds.' },
        { sign: 'The first ones cool down', fix: 'Cover them loosely with clean foil. The next pair melts on top.' },
      ],
    },
  ];
};

/** The wedges go in at a different moment for each size, so they finish with the burgers. */
const fry = (servings: Servings[]): Step => ({
  id: 'fry', part: 'Potatoes', hands: 'on', min: 1, servings,
  short: { 1: 'Right drawer, {timer:wedges}.', 2: 'Right drawer, {timer:wedges}.', 4: 'Both drawers, {timer:wedges}.' },
  text: {
    1: 'Spread the wedges in the right drawer in one layer.\nCook for {timer:wedges}.',
    2: 'Spread the wedges in the right drawer, as flat as they go.\nCook for {timer:wedges}.',
    4: 'Pour off any water in the bowl. Split the wedges between both drawers, as flat as they go.\nCook for {timer:wedges}.',
  },
  pan: 'fryer',
  heat: {
    1: { on: 'fryer', right: { food: 'Potato wedges', setF: 400 } },
    2: { on: 'fryer', right: { food: 'Potato wedges', setF: 400 } },
    4: { on: 'fryer', left: { food: 'Half the wedges', setF: 400 }, right: { food: 'Half the wedges', setF: 400 } },
  },
  cue: 'The fan is running, and you hear a sizzle within a few minutes.',
  timers: [
    { id: 'wedges', name: 'Wedges', min: { 1: 20, 2: 24, 4: 26 } },
    { id: 'shake', name: 'Shake', min: { 1: 10, 2: 12, 4: 13 } },
  ],
  wrong: [
    { sign: 'It will not start', fix: 'Push the drawer in until it clicks. Most air fryers stay off if a drawer is slightly open.' },
    { sign: 'The wedges are piled up', fix: 'That is fine if you shake them well halfway.' },
  ],
});

// The recipe sites were read through search results, not opened as full pages. Reread them before setting `tested`.
export default {
  id: 'cheeseburgers',
  name: 'Crisp-Edged Burgers and Wedges',
  line: 'Two thin patties with crisp brown edges, melted cheese, pickle sauce, and potato wedges from the air fryer.',
  tag: 'F',
  shelf: 'easy',
  level: 1,
  skills: ['Browning thin patties', 'Checking ground beef', 'Crisping potatoes in the air fryer'],
  tested: false,
  methods: ['sear', 'nonstick'],
  scaleNote: {
    sear: {
      1: 'One burger with two patties, cooked in one round. Potatoes in one drawer.',
      2: 'Two burgers, cooked in two quick rounds. Potatoes in one drawer.',
      4: 'Four burgers, cooked in four quick rounds. Potatoes in both drawers.',
    },
    nonstick: {
      1: 'One burger, one round. A nonstick pan stays cooler, so the edges are brown but less crisp. Still a very good burger.',
      2: 'Two burgers, two rounds. A nonstick pan stays cooler, so the edges are brown but less crisp. Still very good.',
      4: 'Four burgers, four rounds, about 6 minutes each. The edges are less crisp than in a cast iron pan.',
    },
  },
  steps: [
    {
      id: 'cut', part: 'Potatoes', hands: 'on', min: { 1: 4, 2: 5, 4: 9 },
      short: 'Potatoes in wedges as thick as a thumb. Rinse, dry well. Oil, salt, paprika, garlic powder.',
      text: 'Cut the potatoes into wedges as thick as your thumb. Rinse them and dry them very well.\nToss in the bowl with the oil, salt, paprika and garlic powder.',
      tools: ['board', 'chefKnife', 'bowl'],
      uses: [
        { ing: 'yukonGold', g: { 1: 200, 2: 400, 4: 800 }, cut: 'in wedges as thick as a thumb' },
        { ing: 'neutralOil', g: { 1: 6, 2: 12, 4: 24 } },
        { ing: 'kosherSalt', g: { 1: 0.7, 2: 1.4, 4: 2.8 } },
        { ing: 'smokedPaprika', g: { 1: 0.6, 2: 1.2, 4: 2.3 } },
        { ing: 'garlicPowder', g: { 1: 0.8, 2: 1.6, 4: 3.1 } },
      ],
      why: 'Rinsing washes off loose starch that would brown too early. Dry potatoes crisp, wet ones steam.',
      wrong: [{ sign: 'The wedges are different sizes', fix: 'Cut the thick ones once more, so they finish together.' }],
    },
    fry([1]),
    {
      id: 'sauce', part: 'Sauce', hands: 'on', min: { 1: 3, 2: 4, 4: 5 },
      short: 'Chop half the pickles small. Stir with the mayonnaise, ketchup and mustard.',
      text: 'Chop half the pickles very small and slice the rest into coins.\nStir the chopped ones with the mayonnaise, ketchup and mustard.',
      tools: ['board', 'chefKnife', 'smallBowl', 'spoons'],
      uses: [
        { ing: 'dillPickles', g: { 1: 20, 2: 40, 4: 80 }, cut: 'half chopped small, half in coins' },
        { ing: 'mayo', g: { 1: 9, 2: 18, 4: 37 } },
        { ing: 'ketchup', g: { 1: 6, 2: 11, 4: 23 } },
        { ing: 'dijon', g: { 1: 2, 2: 4, 4: 8 } },
      ],
      why: 'This is the sauce most burger shops use: rich, sweet and sharp.',
      wrong: [{ sign: 'It is runny', fix: 'The pickles were wet. Stir in a little more mayonnaise.' }],
    },
    {
      id: 'taste-sauce', part: 'Sauce', hands: 'on', min: 1, kind: 'taste',
      short: 'Taste: creamy first, then sweet, then sour pickle.',
      text: 'Taste the sauce on a slice of pickle.\nIt should be creamy first, then a little sweet, then clearly sour.',
      why: 'The sharp part matters most. It cuts through beef and cheese.',
      wrong: [
        { sign: 'Too rich', fix: 'Stir in a small spoonful of juice from the pickle jar.' },
        { sign: 'Too sour', fix: 'Add a little more ketchup.' },
      ],
    },
    {
      id: 'salad', part: 'Salad', hands: 'on', min: { 1: 3, 2: 4, 4: 6 },
      short: 'Set aside 1 lettuce leaf a burger. Slice the rest, halve the tomatoes. No dressing yet.',
      text: 'Rinse and dry the lettuce. Set aside 1 leaf for each burger.\nSlice the rest into ribbons and halve the tomatoes. Put them in a second bowl or clean pot, no dressing yet.',
      tools: ['board', 'chefKnife', 'bowl'],
      uses: [
        { ing: 'romaine', g: { 1: 60, 2: 120, 4: 240 }, cut: '1 leaf a burger kept whole, the rest in ribbons' },
        { ing: 'cherryTomatoes', g: { 1: 60, 2: 120, 4: 240 }, cut: 'halved' },
      ],
      why: 'Do this now, before the board meets raw beef.',
      wrong: [{ sign: 'The lettuce is limp', fix: 'Put it in ice water for 5 minutes, then dry it well.' }],
    },
    fry([2]),
    {
      id: 'shape', part: 'Burgers', hands: 'on', raw: true, min: { 1: 4, 2: 6, 4: 10 },
      short: 'Two 70 g balls each. Press between foil, thin as a pencil, wider than the bun. Do not knead.',
      text: 'Weigh the beef into 70 g balls, 2 for each burger. Do not knead it.\nPress each between two squares of foil with a plate, thin as a pencil and wider than the bun.',
      tools: ['scale', 'foil', 'plate'],
      uses: [{ ing: 'groundBeef', g: { 1: 140, 2: 280, 4: 560 }, eaten: 0.92 }],
      why: 'Beef shrinks as it cooks, so start wider than the bun. Kneading makes it tough.',
      wrong: [
        { sign: 'The edges crack', fix: 'Leave them. Ragged edges are the ones that go crisp.' },
        { sign: 'It is soft and sticky', fix: 'Chill the patties in the fridge for 10 minutes, in their foil.' },
      ],
    },
    washMeat('beef'),
    fry([4]),
    {
      id: 'shake', part: 'Potatoes', hands: 'on', min: 1,
      short: 'Shake timer: shake the wedges hard.',
      text: 'Shake timer rings: pull the drawer out, shake the wedges hard, and slide it back.\nIt may ring earlier or later than this step. Do it then.',
      pan: 'fryer', tools: ['mitts', 'trivet'],
      why: 'Shaking turns fresh sides toward the hot air.',
      wrong: [{ sign: 'They stick', fix: 'Give them 2 more minutes, then nudge them loose with tongs.' }],
    },
    ...inThePan('sear'),
    ...inThePan('nonstick'),
    {
      id: 'wedges-out', part: 'Potatoes', hands: 'on', min: 1, kind: 'taste',
      short: 'Burner off. Wedges timer: crisp outside, soft inside. Taste one. Pinch of salt if it is flat.',
      text: 'Burner off. Wedges timer rings: let one cool for a minute, then taste it.\nIt should be crisp, then soft like mashed potato. Flat? Add a pinch of salt while they are hot.',
      pan: 'fryer', tools: ['mitts', 'trivet'],
      wrong: [
        { sign: 'Hard in the middle', fix: 'Give them 4 more minutes. The burgers can wait under foil.' },
        { sign: 'They finished early', fix: 'Leave them in the drawer, switched off. They stay warm for 10 minutes.' },
      ],
    },
    {
      id: 'dress', part: 'Salad', hands: 'on', min: 1,
      short: 'Toss the salad with olive oil, vinegar and a pinch of salt.',
      text: 'Toss the lettuce and tomatoes with the olive oil, vinegar and a pinch of salt.',
      tools: ['bowl', 'spoons'],
      uses: [
        { ing: 'oliveOil', g: { 1: 3, 2: 6, 4: 12 } },
        { ing: 'sherryVinegar', g: { 1: 3, 2: 5, 4: 10 } },
      ],
      why: 'Dressed at the last minute, the lettuce stays crisp.',
      wrong: [{ sign: 'It tastes of nothing', fix: 'Add a few more drops of vinegar before you add salt.' }],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: { 1: 2, 2: 3, 4: 4 }, kind: 'plate',
      short: 'Sauce on both buns. Lettuce, both patties, pickles, top. Wedges and salad beside it.',
      text: 'Sauce on both halves of the bun. Then the lettuce leaf, the two patties and the pickle coins.\nPress the top on lightly. Wedges and salad beside it.',
      tools: ['plate'],
      why: 'Lettuce goes under the beef, where it catches the juice.',
      wrong: [{ sign: 'It slides apart', fix: 'Press it down gently and wait one minute. The cheese sets and holds it.' }],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 20, kind: 'eat',
      short: 'Eat it hot. Dip the wedges in the spare sauce.',
      text: 'Sit down and eat it hot.\nDip the wedges in any sauce that is left.',
      wrong: [{ sign: 'A burger is left over', fix: 'Fridge within 2 hours, patties without the bun. Eat within 3 days, heated to {temp:leftovers}.' }],
    },
  ],
  cookedG: { 1: 485, 2: 970, 4: 1930 },
  swaps: [
    { out: 'americanCheese', in: 'cheddar', ratio: 1, note: 'More flavor, less melt. Slice it thin and put it on the moment you flip.' },
    { out: 'mayo', in: 'greekYogurt', ratio: 1, note: 'Tangier, with far less fat.', lighter: true },
  ],
  plating: ['Burger a little off center.', 'Wedges leaning against it, crisp side up.', 'Salad on the other side, tomatoes showing.', 'Let some cheese and sauce show at the edge.'],
  sources: [
    { name: "America's Test Kitchen: Smashed Burgers", url: 'https://www.americastestkitchen.com/recipes/12825-smashed-burgers' },
    { name: 'Once Upon a Chef: Smash Burgers', url: 'https://www.onceuponachef.com/recipes/smash-burgers.html' },
    { name: 'The Kitchn: How To Make Burgers on the Stovetop', url: 'https://www.thekitchn.com/how-to-make-burgers-on-the-stovetop-cooking-lessons-from-the-kitchn-217722' },
    { name: 'Well Plated: Air Fryer Potato Wedges', url: 'https://www.wellplated.com/air-fryer-potato-wedges/' },
    { name: 'FoodSafety.gov: Safe Minimum Internal Temperatures', url: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures' },
  ],
} satisfies Recipe;
