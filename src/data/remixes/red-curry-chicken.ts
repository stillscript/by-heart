import type { Recipe } from '../types.ts';

export default {
  id: 'red-curry-chicken',
  name: 'Red Curry Chicken with Rice and Spinach',
  line: 'Roast chicken and carrots in a spicy coconut sauce, with lime and cilantro.',
  tag: 'F',
  level: 2,
  skills: ['Frying curry paste', 'Balancing lime, salt and heat'],
  tested: false,
  methods: ['stove'],
  serves: [1, 2],
  from: { recipe: 'roast-chicken', portions: { 1: 1, 2: 2 } },
  scaleNote: {
    stove: { 1: 'One box of roast chicken makes one big bowl. For a lighter one, leave out the chicken skin.', 2: 'Two boxes of roast chicken make two big bowls. For lighter ones, leave out the chicken skin.' },
  },
  steps: [
    {
      id: 'box', part: 'Chicken', hands: 'on', min: { 1: 3, 2: 5 },
      short: 'Check the eat-by day, rice too. Chicken in big bites. Gravy apart.',
      text: 'Check the labels on the chicken and any boxed rice: today must be the eat-by day or earlier.\nPull the chicken into large bites, about an inch. Keep the gravy apart.',
      tools: ['board'],
      why: 'Larger pieces stay juicy in the sauce. Thin shreds dry out.',
      wrong: [
        { sign: 'The eat-by day has passed', fix: 'Throw it away. A new sauce does not make it safe or restart the clock.' },
        { sign: 'The meat is stuck to a bone', fix: 'Cut it off with a knife. The curry is easier to eat without bones.' },
      ],
    },
    {
      id: 'herbs', part: 'Toppings', hands: 'on', min: 3,
      short: 'Ginger grated. Cilantro chopped. Lime in wedges.',
      text: 'Scrape the skin off the ginger with a spoon and grate it finely.\nRinse, dry and roughly chop the cilantro. Cut the lime into wedges.',
      tools: ['zester', 'board', 'chefKnife', 'spoons'],
      uses: [
        { ing: 'ginger', g: { 1: 4, 2: 8 }, cut: 'finely grated' },
        { ing: 'cilantro', g: { 1: 7.5, 2: 15 }, cut: 'roughly chopped' },
        { ing: 'lime', g: { 1: 35, 2: 70 }, cut: 'in wedges', eaten: 0.35 },
      ],
      why: 'Fresh ginger wakes up curry paste from a jar.',
      wrong: [
        { sign: 'Ginger strings on the grater', fix: 'Leave them there and scrape the juicy part off the back.' },
      ],
    },
    {
      id: 'paste', part: 'Sauce', hands: 'on', min: 4,
      short: '3 tbsp coconut milk, curry paste, ginger in the deep skillet. Front right, 3 minutes.',
      text: 'Shake the coconut milk can hard, then open it. Put 3 tablespoons, the curry paste and ginger in the deep skillet.\nStir on the front right burner for 3 minutes.',
      pan: 'skillet', tools: ['canOpener', 'spoons', 'woodenSpoon'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'It thickens, turns a deeper red and smells strong and toasty.',
      uses: [
        { ing: 'redCurryPaste', g: { 1: 12.5, 2: 25 } },
        { ing: 'lightCoconutMilk', g: { 1: 130, 2: 260 } },
      ],
      why: 'Frying wakes up the spices. Boiled paste tastes raw and flat.',
      wrong: [
        { sign: 'It sticks or darkens fast', fix: 'Add another spoonful of coconut milk and scrape.' },
        { sign: 'It makes you cough', fix: 'That is the chili. Turn the fan on high and lean back.' },
      ],
    },
    {
      id: 'sauce', part: 'Sauce', hands: 'on', min: 4,
      short: { 1: 'Rest of the weighed coconut milk, gravy, 100 g water. Stir until it bubbles.', 2: 'Rest of the weighed coconut milk, gravy, 200 g water. Stir until it bubbles.' },
      text: {
        1: 'Weigh the rest of the coconut milk so you use 130 g in all. Stir it in with the gravy and 100 g of water.\nHeat until it bubbles gently.',
        2: 'Weigh the rest of the coconut milk so you use 260 g in all. Stir it in with the gravy and 200 g of water.\nHeat until it bubbles gently.',
      },
      pan: 'skillet', tools: ['woodenSpoon', 'scale'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'Smooth, orange-red, with gentle bubbles across the middle.',
      why: 'The flour in the gravy thickens the curry for you.',
      wrong: [
        { sign: 'Lumps of gravy', fix: 'Press them against the pan with the spoon. They melt once it bubbles.' },
        { sign: 'The sauce looks grainy', fix: 'It boiled too hard. Turn the flame down and stir. It tastes the same.' },
        { sign: 'What to do with the leftover coconut milk', fix: 'Put it in a box in the fridge and use it within 3 days, or freeze it.' },
      ],
    },
    {
      id: 'taste-sauce', part: 'Sauce', hands: 'on', min: 1, kind: 'taste',
      short: 'Taste the bubbling sauce: spicy, rich, not bright yet.',
      text: 'Once it has bubbled for a minute, cool a little on a spoon and taste it.\nIt should be spicy, rich and savory. The bright part comes later.',
      tools: ['spoons'],
      why: 'Jars of paste vary a lot in heat. Now you can still adjust.',
      wrong: [
        { sign: 'Too spicy', fix: 'Stir in more coconut milk, 2 tablespoons at a time.' },
        { sign: 'Weak', fix: 'Stir a teaspoon of paste into a little hot sauce until smooth, then add it.' },
      ],
    },
    {
      id: 'in', part: 'Chicken', hands: 'on', min: 7,
      short: 'Chicken, carrots, onions, cold rice in. Lid on, medium-low, {timer:curry}.',
      text: 'Break up the cold rice with your fingers. Stir it in with the chicken, carrots and onions.\nTurn the flame to medium-low. Lid on for {timer:curry}.',
      pan: 'skillet', tools: ['woodenSpoon'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium-low', flame: 'Small, steady flames, well below the pan' },
      cue: 'Bubbles come back around the edge, then in the middle.',
      uses: [{ ing: 'cookedRice', g: { 1: 90, 2: 180 } }],
      timers: [{ id: 'curry', name: 'Curry', min: 6 }],
      why: 'The rice drinks up some sauce and makes the bowl creamy.',
      wrong: [
        { sign: 'The rice is from days ago', fix: 'Use it only if it was chilled within 1 hour and is no more than 3 days old. If you are not sure, open a pouch.' },
        { sign: 'It sticks at the bottom', fix: 'Stir in 3 tablespoons of water and scrape gently. Stir once halfway.' },
      ],
    },
    {
      id: 'check', part: 'Chicken', hands: 'on', min: 1,
      short: 'Curry timer: thickest chicken piece and the rice need {temp:leftovers}.',
      text: 'Curry timer rings: stir, then probe the thickest piece of chicken and the middle of the rice.\nBoth need {temp:leftovers}. Low? 2 more minutes, lid on.',
      pan: 'skillet', tools: ['thermometer', 'woodenSpoon'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium-low', flame: 'Small, steady flames, well below the pan' },
      cue: 'The whole pan bubbles, not only the edges, and the rice steams.',
      check: { temp: 'leftovers', probe: 'In the middle of the thickest piece of chicken, then once in the middle of the rice.' },
      why: 'The rice is a leftover too, so both have to get hot.',
      wrong: [
        { sign: 'It reads low', fix: 'Wash the probe, cook 2 more minutes with the lid on, and check another piece.' },
        { sign: 'It is getting dry', fix: 'Stir in a few tablespoons of water. It should move like loose porridge.' },
      ],
    },
    {
      id: 'spinach', part: 'Vegetables', hands: 'on', min: 2,
      short: 'Spinach in, 1 minute. Burner off.',
      text: 'Stir in the spinach a handful at a time, until it goes soft. That takes about 1 minute.\nTurn the burner off.',
      pan: 'skillet', tools: ['woodenSpoon'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium-low', flame: 'Small, steady flames, well below the pan, then off' },
      cue: 'The leaves collapse and turn a deep, shiny green.',
      uses: [{ ing: 'spinach', g: { 1: 60, 2: 120 } }],
      why: 'Spinach needs heat, not time. Longer turns it gray.',
      wrong: [
        { sign: 'It does not fit', fix: 'Add half, wait 20 seconds for it to shrink, then add the rest.' },
        { sign: 'The sauce turns thin', fix: 'The spinach let out water. Leave the lid off for a minute.' },
      ],
    },
    {
      id: 'taste', part: 'Plate', hands: 'on', min: 1, kind: 'taste',
      short: 'Half the lime in. Taste: spicy, creamy, sharp at the end.',
      text: 'With the burner off, squeeze in half the lime and stir. Taste.\nIt should be spicy, creamy and a little sweet, then sharp from the lime.',
      why: 'Lime loses its smell when it boils, so it goes in last.',
      wrong: [
        { sign: 'Flat', fix: 'Stir in a few drops of fish sauce or soy sauce, or a small pinch of salt.' },
        { sign: 'Heavy', fix: 'Squeeze in more lime.' },
        { sign: 'Harsh', fix: 'Stir in a small pinch of sugar or a spoon of coconut milk.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 1, kind: 'plate',
      short: 'Bowl, cilantro, lime.',
      text: 'Spoon the curry into a deep bowl.\nPut the cilantro on top and the last lime at the side.',
      tools: ['ladle'],
      wrong: [
        { sign: 'It has gone thick', fix: 'Stir in a splash of hot water before you serve it.' },
      ],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: 'Eat it all today. Making curry does not restart the eat-by day.',
      text: 'Sit down and eat it all today.\nThe chicken and rice have both been heated twice, so leftovers from this bowl go in the trash.',
      wrong: [
        { sign: 'It is too much for one sitting', fix: 'Next time, leave half the chicken in the box before you start. A new sauce does not restart its eat-by day.' },
      ],
    },
  ],
  // The chicken box, plus sauce, rice and spinach.
  cookedG: { 1: 830, 2: 1660 },
  swaps: [
    {
      out: 'cookedRice', in: 'cauliflower', ratio: 1, lighter: true, note: 'Lighter, and still soaks up sauce. It keeps a little bite.',
      text: { in: 'Chop the cauliflower as small as peas. Stir it in with the chicken, carrots and onions.\nTurn the flame to medium-low. Lid on for {timer:curry}.' },
    },
    { out: 'lightCoconutMilk', in: 'coconutMilk', ratio: 1, note: 'Richer and creamier, with more fat.' },
  ],
  plating: [
    'A deep bowl, chicken at the top.',
    'A few carrots pulled into view.',
    'Cilantro in one loose pile.',
    'Lime wedge at the edge.',
  ],
  sources: [
    { name: 'Hot Thai Kitchen: Quick and Easy Thai Red Curry Chicken', url: 'https://hot-thai-kitchen.com/quick-red-curry-chicken/' },
    { name: 'Hot Thai Kitchen: Thai Red Curry Chicken with Squash', url: 'https://hot-thai-kitchen.com/red-curry-chicken-squash/' },
  ],
} satisfies Recipe;
