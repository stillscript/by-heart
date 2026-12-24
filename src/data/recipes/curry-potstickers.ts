import type { Recipe } from '../types.ts';

const medium = { on: 'burner', burner: 'front-left', level: 'medium', flame: 'Flames reaching halfway to the edge of the pan' } as const;
const gentle = { on: 'burner', burner: 'front-left', level: 'medium-low', flame: 'Short, steady flames that stay under the middle of the pan' } as const;

// The recipe sites were read through search results, not opened as full pages. Reread them before setting `tested`.
export default {
  id: 'curry-potstickers',
  name: 'Red Curry Coconut Potstickers',
  line: 'Frozen chicken gyoza simmered in a creamy red curry sauce with tofu and spinach. One pan, straight from the freezer.',
  tag: 'F',
  shelf: 'tj',
  level: 1,
  skills: ['Frying curry paste', 'Cooking dumplings from frozen', 'Balancing salty, sweet and sour'],
  tested: false,
  methods: ['stove'],
  scaleNote: {
    stove: {
      1: 'One bowl, with 8 potstickers. A lot of coconut milk is left. It freezes well.',
      2: 'Two bowls, with 8 potstickers each, in one layer.',
      4: 'Four bowls, with 7 potstickers each. The skillet is very full, so they overlap and get moved around halfway.',
    },
  },
  steps: [
    {
      id: 'chop', part: 'Sauce', hands: 'on', min: { 1: 6, 2: 7, 4: 10 },
      short: 'Chop garlic, grate ginger, slice scallions and pepper, tofu in 1 inch cubes. Halve the lime.',
      text: 'Chop the garlic and grate the ginger. Slice the scallions and the pepper thin.\nDry the tofu and cut it into 1 inch cubes. Halve the lime.',
      tools: ['board', 'chefKnife', 'zester'],
      uses: [
        { ing: 'garlic', g: { 1: 5, 2: 10, 4: 15 }, cut: 'finely chopped' },
        { ing: 'ginger', g: { 1: 5, 2: 10, 4: 15 }, cut: 'grated' },
        { ing: 'scallion', g: { 1: 15, 2: 30, 4: 60 }, cut: 'thinly sliced' },
        { ing: 'redPepper', g: { 1: 50, 2: 100, 4: 200 }, cut: 'in thin strips' },
        { ing: 'tofu', g: { 1: 130, 2: 260, 4: 400 }, cut: 'in 1 inch cubes' },
        { ing: 'lime', g: { 1: 35, 2: 70, 4: 140 }, cut: 'halved', eaten: 0.35 },
      ],
      why: 'Leave the potstickers in the freezer. Thawed, they stick together and tear.',
      wrong: [{ sign: 'The tofu is wet', fix: 'Press it between paper towels with your palm for 30 seconds.' }],
    },
    {
      id: 'paste', part: 'Sauce', hands: 'on', min: 3,
      short: 'Oil, front-left, medium. Garlic, ginger, curry paste, 1 to 2 minutes, stirring.',
      text: 'Heat the oil in the skillet, front-left burner, medium, 1 minute.\nStir in the garlic, ginger and curry paste for 1 to 2 minutes.',
      pan: 'skillet', tools: ['woodenSpoon'],
      heat: medium,
      cue: 'It smells strong enough to make you step back, and the oil turns red.',
      uses: [
        { ing: 'neutralOil', g: { 1: 4.5, 2: 7, 4: 9 } },
        { ing: 'redCurryPaste', g: { 1: 12, 2: 24, 4: 45 } },
      ],
      why: 'Frying wakes the paste up. Stirred straight into liquid, it tastes flat and raw.',
      wrong: [
        { sign: 'It sticks and darkens', fix: 'Pour in the coconut milk now.' },
        { sign: 'It makes you cough', fix: 'Fan on high. That is the chili, and it passes.' },
      ],
    },
    {
      id: 'sauce', part: 'Sauce', hands: 'on', min: { 1: 3, 2: 4, 4: 5 },
      short: { 1: 'Coconut milk, 80 g water, soy sauce, brown sugar. Stir smooth. Gentle bubble.', 2: 'Coconut milk, 140 g water, soy sauce, brown sugar. Stir smooth. Gentle bubble.', 4: 'Coconut milk, 220 g water, soy sauce, brown sugar. Stir smooth. Gentle bubble.' },
      text: {
        1: 'Stir in the coconut milk, 80 g of water, the soy sauce and the sugar.\nStir until smooth, and wait for a gentle bubble.',
        2: 'Stir in the coconut milk, 140 g of water, the soy sauce and the sugar.\nStir until smooth, and wait for a gentle bubble.',
        4: 'Stir in the coconut milk, 220 g of water, the soy sauce and the sugar.\nStir until smooth, and wait for a gentle bubble.',
      },
      pan: 'skillet', tools: ['woodenSpoon', 'canOpener', 'scale'],
      heat: medium,
      cue: 'The sauce is an even orange, with bubbles around the edge.',
      uses: [
        { ing: 'coconutMilk', g: { 1: 110, 2: 200, 4: 400 } },
        { ing: 'soySauce', g: { 1: 3, 2: 6, 4: 12 } },
        { ing: 'brownSugar', g: { 1: 3, 2: 6, 4: 12 } },
      ],
      wrong: [
        { sign: 'White lumps', fix: 'That is coconut cream. It melts as it warms.' },
        { sign: 'Coconut milk is left in the can', fix: 'Freeze it flat in a bag, or keep it in a lidded box in the fridge for up to 4 days.' },
      ],
    },
    {
      id: 'taste-sauce', part: 'Sauce', hands: 'on', min: 1, kind: 'taste',
      short: 'Taste the sauce: rich, hot, a little sweet. It is missing something sour, on purpose.',
      text: 'Taste a little of the sauce.\nIt should be rich, hot and a little sweet. It is missing something sour, and that comes last.',
      why: 'Taste it before the potstickers go in. After that, wait until they are cooked.',
      wrong: [
        { sign: 'Too hot', fix: 'Add more coconut milk and a pinch of sugar.' },
        { sign: 'No heat', fix: 'Stir in a little more curry paste. Some brands are much milder.' },
      ],
    },
    {
      id: 'simmer', part: 'Potstickers', hands: 'on', min: { 1: 10, 2: 12, 4: 16 },
      short: { 1: 'Potstickers, tofu, pepper in. Wait for bubbles. Lid on, medium-low, {timer:cook}. Wash hands and tongs.', 2: 'Potstickers, tofu, pepper in. Wait for bubbles. Lid on, medium-low, {timer:cook}. Wash hands and tongs.', 4: 'Potstickers, tofu, pepper in. Bubbles, then lid, medium-low, {timer:cook}. Top ones down halfway. Wash hands, tongs.' },
      text: {
        1: 'Frozen potstickers in the sauce, flat side down, tofu and pepper around them. Wait for bubbles.\nLid on, medium-low, {timer:cook}. Wash your hands and the tongs.',
        2: 'Frozen potstickers in the sauce, flat side down, tofu and pepper around them. Wait for bubbles.\nLid on, medium-low, {timer:cook}. Wash your hands and the tongs.',
        4: 'Tuck the potstickers, tofu and pepper into the sauce. Wait for bubbles. Lid on, medium-low, {timer:cook}.\nHalfway, move the top ones down. Then wash hands and tongs.',
      },
      pan: 'skillet', tools: ['tongs'],
      heat: gentle,
      cue: 'A gentle bubble. The wrappers go from white to see-through.',
      uses: [{ ing: 'gyoza', g: { 1: 160, 2: 320, 4: 560 } }],
      timers: [{ id: 'cook', name: 'Potsticker', min: { 1: 8, 2: 9, 4: 12 } }],
      why: 'The sauce boils from below, and steam cooks the tops.',
      wrong: [
        { sign: 'They stick to the pan', fix: 'Shake the pan gently. They let go once the wrapper is soft.' },
        { sign: 'The sauce looks thick already', fix: 'Add 3 spoonfuls of water. It has to stay loose until they are cooked.' },
        { sign: 'The coconut milk splits into oil and grains', fix: 'Turn the flame down. It still tastes good, and stirring brings most of it back.' },
      ],
    },
    {
      id: 'check', part: 'Potstickers', hands: 'on', min: 2,
      short: {
        1: 'Potsticker timer: probe the 2 fattest ones: {temp:poultry}. Low? Lid on, 2 minutes.',
        2: 'Potsticker timer: probe the 2 fattest ones: {temp:poultry}. Low? Lid on, 2 minutes.',
        4: 'Potsticker timer: probe 4 fat ones, from the top and the edge: {temp:poultry}. Low? Lid on, 2 minutes.',
      },
      text: {
        1: 'Potsticker timer rings: probe the 2 fattest ones in the middle. Safe minimum {temp:poultry}.\nLow? Lid on for 2 more minutes, wash the probe, check again.',
        2: 'Potsticker timer rings: probe the 2 fattest ones in the middle. Safe minimum {temp:poultry}.\nLow? Lid on for 2 more minutes, wash the probe, check again.',
        4: 'Potsticker timer rings: probe 4 fat ones, from the top and the edge. Safe minimum {temp:poultry}.\nAny low? Lid on for 2 more minutes, wash the probe, check again.',
      },
      pan: 'skillet', tools: ['thermometer', 'tongs'],
      heat: gentle,
      cue: 'The filling is firm when you press one with the spoon.',
      check: { temp: 'poultry', probe: 'From the end, into the middle of the filling. Pick the fattest ones, near the edge of the pan and on top of the pile.' },
      why: 'The bag does not promise that the chicken inside is fully cooked, so treat it as raw.',
      wrong: [
        { sign: 'One burst', fix: 'Leave it. It makes the sauce better.' },
        { sign: 'The edge ones are colder', fix: 'Move them to the middle for the last 2 minutes.' },
      ],
    },
    {
      id: 'spinach', part: 'Vegetables', hands: 'on', min: 2,
      short: 'Spinach in by the handful, 1 minute, lid off. Burner off.',
      text: 'Push the spinach into the sauce by the handful, about 1 minute, until it is just soft.\nTurn the burner off.',
      pan: 'skillet', tools: ['woodenSpoon'],
      heat: gentle,
      cue: 'The leaves turn dark green and sink into the sauce.',
      uses: [{ ing: 'spinach', g: { 1: 60, 2: 120, 4: 200 } }],
      wrong: [
        { sign: 'It does not fit', fix: 'Lay it on top, lid on for 30 seconds, then push it in.' },
        { sign: 'The sauce went thin', fix: 'Leave the lid off for 1 more minute before you turn the burner off.' },
      ],
    },
    {
      id: 'taste', part: 'Sauce', hands: 'on', min: 1, kind: 'taste',
      short: 'Squeeze in half the lime. Taste: rich, then bright, then hot.',
      text: 'Squeeze in half the lime and stir gently. Taste the sauce again.\nNow it should be rich, then bright, then hot.',
      why: 'Curry needs sour to balance the coconut. Compare it with the first taste.',
      wrong: [
        { sign: 'Flat', fix: 'A few drops of soy sauce.' },
        { sign: 'Too sour', fix: 'A pinch of brown sugar.' },
        { sign: 'Too rich', fix: 'More lime, and a spoonful of water.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 2, kind: 'plate',
      short: 'Sauce first, potstickers on top, scallions, lime.',
      text: 'Ladle the sauce, tofu and spinach into a wide bowl. Set the potstickers on top.\nScatter the raw scallions over them and add a wedge of lime.',
      tools: ['ladle', 'plate'],
      why: 'On top, the potstickers show, and the scallions stay crisp.',
      wrong: [{ sign: 'There is a lot of sauce', fix: 'Good. Eat it with a spoon, or over rice if you have some.' }],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: 'Eat right away. The first bite is very hot inside.',
      text: 'Sit down and eat right away.\nBite one open first and let it cool. The middle is very hot.',
      wrong: [{ sign: 'Some is left over', fix: 'Fridge within 2 hours. Eat it by {day:3}, heated to {temp:leftovers}. The wrappers will be softer.' }],
    },
  ],
  cookedG: { 1: 590, 2: 1130, 4: 1960 },
  swaps: [
    { out: 'coconutMilk', in: 'lightCoconutMilk', ratio: 1, note: 'A thinner, lighter sauce that still tastes of coconut.', lighter: true },
    {
      out: 'spinach', in: 'broccoli', ratio: 1.5, note: 'More crunch. Cut it small.',
      text: { spinach: 'Push the broccoli, cut as small as a grape, into the sauce. Lid on for 4 minutes, until a knife slides in.\nTurn the burner off.' },
    },
  ],
  plating: ['Sauce first, in a wide bowl.', 'Potstickers on top, folded edge up.', 'Red pepper and green spinach showing between them.', 'Scallions last, lime on the rim.'],
  sources: [
    { name: 'SoupAddict: Thai Red Curry Dumpling Soup', url: 'https://soupaddict.com/thai-red-curry-dumpling-soup/' },
    { name: 'Tasting Table: Frozen Dumplings in Easy Red Curry Soup', url: 'https://www.tastingtable.com/2308340/upgrade-frozen-dumplings-easy-red-curry-soup/' },
    { name: 'Girl Carnivore: Coconut Curry Dumpling Bake', url: 'https://girlcarnivore.com/coconut-curry-dumpling-bake/' },
    { name: 'FoodSafety.gov: Safe Minimum Internal Temperatures', url: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures' },
  ],
} satisfies Recipe;
