import type { Recipe } from '../types.ts';

export default {
  id: 'chicken-white-bean-soup',
  name: 'Chicken, White Bean and Kale Soup',
  line: 'Creamy beans, garlic and kale in a broth that starts with your gravy.',
  tag: 'F',
  level: 1,
  skills: ['Thickening soup with beans', 'Turning gravy into broth'],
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
      short: 'Check the eat-by day. Cut chicken, carrots and onions into bites.',
      text: 'Check the label: today must be the eat-by day or earlier.\nCut chicken, carrots and onions into bites. Keep the gravy apart.',
      tools: ['board', 'chefKnife'],
      why: 'Pieces of one size heat through together, and fit on a spoon.',
      wrong: [
        { sign: 'The eat-by day has passed', fix: 'Throw it away. Boiling it into soup does not make it safe or restart the clock.' },
        { sign: 'Small bones or gristle', fix: 'Pull them out with your fingers now. They are hard to find in soup.' },
      ],
    },
    {
      id: 'kale', part: 'Vegetables', hands: 'on', min: { 1: 4, 2: 5 },
      short: 'Kale off the stems, in ½ inch ribbons. Garlic finely chopped.',
      text: 'Rinse the kale. Pull the leaves off the thick stems and cut them into ribbons ½ inch wide.\nPeel the garlic and chop it finely.',
      tools: ['board', 'chefKnife'],
      uses: [
        { ing: 'kale', g: { 1: 50, 2: 100 }, cut: 'leaves only, in ½ inch ribbons' },
        { ing: 'garlic', g: { 1: 5, 2: 10 }, cut: 'finely chopped' },
      ],
      why: 'Kale stems need 20 minutes to soften. The leaves need about 6.',
      wrong: [
        { sign: 'The leaves will not come off', fix: 'Fold the leaf in half and cut along the stem with the knife.' },
      ],
    },
    {
      id: 'beans', part: 'Beans', hands: 'on', min: 2,
      short: { 1: 'Drain and rinse half the can of beans. Box the rest.', 2: 'Drain and rinse the can of beans.' },
      text: {
        1: 'Open the beans, tip them into the colander and rinse them.\nWeigh out what you need. Put the rest in a box in the fridge, not in the can.',
        2: 'Open the beans, tip them into the colander and rinse them.\nLet them drain.',
      },
      tools: ['canOpener', 'colander', 'scale'],
      uses: [{ ing: 'whiteBeans', g: { 1: 125, 2: 250 }, cut: 'drained and rinsed' }],
      why: 'Rinsing washes off salt and the tinny taste of the can.',
      wrong: [
        { sign: 'The can is swollen or spurts', fix: 'Do not taste it. Throw it away and use another can.' },
      ],
    },
    {
      id: 'garlic', part: 'Broth', hands: 'on', min: 3,
      short: '2 tbsp gravy, garlic, chili flakes in the deep skillet. Front right, 2 minutes.',
      text: 'Put 2 tablespoons of the cold gravy, the garlic and the chili flakes in the deep skillet.\nStir on the front right burner for 2 minutes.',
      pan: 'skillet', tools: ['woodenSpoon', 'spoons'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'The gravy melts and bubbles, and the garlic smells sweet.',
      uses: [{ ing: 'chiliFlakes', g: { 1: 0.3, 2: 0.6 } }],
      why: 'Gravy already holds chicken fat, so you need no oil.',
      wrong: [
        { sign: 'The garlic browns', fix: 'Add the beans and water from the next step right away.' },
        { sign: 'The gravy sticks', fix: 'Stir in a tablespoon of water and scrape gently.' },
      ],
    },
    {
      id: 'broth', part: 'Broth', hands: 'on', min: 5,
      short: { 1: 'Beans, stock, 200 g water, rest of the gravy. Mash a third of the beans. Bubble.', 2: 'Beans, stock, 400 g water, rest of the gravy. Mash a third of the beans. Bubble.' },
      text: {
        1: 'Add the beans, stock, 200 g of water and the rest of the gravy.\nPress about a third of the beans flat against the pan. Heat until it bubbles all over.',
        2: 'Add the beans, stock, 400 g of water and the rest of the gravy.\nPress about a third of the beans flat against the pan. Heat until it bubbles all over.',
      },
      pan: 'skillet', tools: ['woodenSpoon', 'scale'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'Bubbles all over the top, and the broth turns pale and creamy.',
      uses: [{ ing: 'stock', g: { 1: 100, 2: 200 } }],
      why: 'Crushed beans thicken the soup, with no cream or flour.',
      wrong: [
        { sign: 'Lumps of gravy', fix: 'Keep stirring. They melt once it bubbles.' },
        { sign: 'The beans slide away', fix: 'Press them against the side of the pan with the back of the spoon.' },
      ],
    },
    {
      id: 'taste-broth', part: 'Broth', hands: 'on', min: 1, kind: 'taste',
      short: 'Taste the bubbling broth: savory, creamy, a little spicy.',
      text: 'Once the broth has bubbled for 1 minute, cool a spoonful and taste it.\nIt should be savory, creamy and a little spicy.',
      tools: ['spoons'],
      why: 'No salt goes in before now. The gravy and beans brought their own.',
      wrong: [
        { sign: 'Flat', fix: 'Wait for the cheese and lemon at the end before you add salt.' },
        { sign: 'Thin', fix: 'Crush a few more beans against the pan.' },
      ],
    },
    {
      id: 'chicken-in', part: 'Chicken', hands: 'on', min: 8,
      short: 'Kale in, then chicken, carrots, onions. Lid on, {timer:soup}.',
      text: 'Stir in the kale, a handful at a time. It shrinks fast.\nAdd the chicken, carrots and onions. Put the lid on for {timer:soup}.',
      pan: 'skillet', tools: ['woodenSpoon'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium-low', flame: 'Small, steady flames, well below the pan' },
      cue: 'It cools down at first, then gentle bubbles come back. The kale turns dark green and soft.',
      timers: [{ id: 'soup', name: 'Soup', min: 7 }],
      why: 'Kale softens in the time cold chicken needs to get hot. Longer would dry the chicken.',
      wrong: [
        { sign: 'No bubbles after 3 minutes', fix: 'Turn the flame up to medium until they come back, then down again.' },
        { sign: 'It boils over', fix: 'Set the lid slightly open and turn the flame down.' },
        { sign: 'It looks like stew', fix: 'Stir in a little water until it moves easily.' },
      ],
    },
    {
      id: 'check', part: 'Chicken', hands: 'on', min: 1,
      short: 'Soup timer: thickest piece needs {temp:leftovers}. Burner off.',
      text: 'Soup timer rings: lift out the thickest piece on a spoon and probe it. It needs {temp:leftovers}.\nLow? 2 more minutes, lid on. Then turn the burner off.',
      pan: 'skillet', tools: ['thermometer', 'spoons'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium-low', flame: 'Small, steady flames, well below the pan' },
      cue: 'The whole pan bubbles, not only the edges.',
      check: { temp: 'leftovers', probe: 'In the middle of the thickest piece of chicken.' },
      why: 'Hot broth does not prove that the middle of the chicken is hot.',
      wrong: [
        { sign: 'It reads low', fix: 'Wash the probe, cook 2 more minutes with the lid on, and check another piece.' },
        { sign: 'The piece is too thin to probe', fix: 'Stack two or three pieces and probe the middle of the stack.' },
      ],
    },
    {
      id: 'taste', part: 'Plate', hands: 'on', min: 2, kind: 'taste',
      short: 'Lemon and half the Parmesan in. Taste: creamy, savory, bright.',
      text: 'Squeeze in the lemon. Grate in half the Parmesan and stir. Taste.\nIt should be creamy and savory, with a fresh edge.',
      pan: 'skillet', tools: ['zester'],
      uses: [
        { ing: 'lemon', g: { 1: 30, 2: 60 }, cut: 'in wedges', eaten: 0.35 },
        { ing: 'parmesan', g: { 1: 6, 2: 12 }, cut: 'finely grated' },
      ],
      why: 'Beans and gravy are soft, round flavors. Lemon gives them an edge.',
      wrong: [
        { sign: 'Flat', fix: 'Add a small pinch of salt, stir and taste again.' },
        { sign: 'Heavy', fix: 'Add another squeeze of lemon.' },
        { sign: 'Dull', fix: 'Add black pepper or a few more chili flakes.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 1, kind: 'plate',
      short: 'Bowl, rest of the Parmesan on top.',
      text: 'Ladle the soup into a warm, deep bowl.\nGrate the rest of the Parmesan on top.',
      tools: ['ladle', 'zester'],
      wrong: [
        { sign: 'The chicken sinks out of sight', fix: 'Lift a few pieces and carrots onto the top with a spoon.' },
      ],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: 'Eat it all today, or by the first eat-by day on the chicken box.',
      text: 'Sit down and eat.\nAny left? Fridge within 2 hours, and eat it by the day already written on the chicken box.',
      wrong: [
        { sign: 'You want to keep it longer', fix: 'Making soup does not restart the clock. Keep to the first eat-by day.' },
      ],
    },
  ],
  // The chicken box, plus beans, kale and about 250 g of broth.
  cookedG: { 1: 960, 2: 1920 },
  swaps: [
    {
      out: 'whiteBeans', in: 'cauliflower', ratio: 1, lighter: true, note: 'Lighter and milder. The broth is thinner.',
      text: {
        beans: 'Rinse the cauliflower and cut it into pieces no bigger than a grape.\nWeigh out what you need.',
        broth: { 1: 'Add the cauliflower, stock, 200 g of water and the gravy. Bubble for 6 minutes with the lid on.\nCrush some against the pan.', 2: 'Add the cauliflower, stock, 400 g of water and the gravy. Bubble for 6 minutes with the lid on.\nCrush some against the pan.' },
      },
    },
  ],
  plating: [
    'A deep bowl, filled two thirds.',
    'Chicken and carrots lifted to the top.',
    'Parmesan over the middle.',
    'Black pepper last.',
  ],
  sources: [
    { name: 'The Mediterranean Dish: Chicken and Kale Soup with White Beans', url: 'https://www.themediterraneandish.com/white-bean-kale-soup-chicken/' },
  ],
} satisfies Recipe;
