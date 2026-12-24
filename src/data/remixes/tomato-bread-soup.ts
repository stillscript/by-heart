import type { Recipe } from '../types.ts';

// The sources were read through search results, not opened as full pages. Reread them before setting `tested`.
export default {
  id: 'tomato-bread-soup',
  name: 'Tomato Bread Soup with Egg Ribbons',
  line: 'A thick, smoky tomato soup with kale, silky ribbons of egg, crunchy toast and lemon.',
  tag: 'F',
  level: 1,
  skills: ['Making egg ribbons', 'Turning a sauce into a soup', 'Finishing with lemon'],
  tested: false,
  methods: ['stove'],
  serves: [1, 2],
  from: { recipe: 'shakshuka', portions: { 1: 1, 2: 2 } },
  scaleNote: {
    stove: {
      1: 'One packed portion of shakshuka sauce, with its own 2 eggs, feta and bread.',
      2: 'Two packed portions of shakshuka sauce, with their own 4 eggs, feta and bread.',
    },
  },
  steps: [
    {
      id: 'set-out', part: 'Bread', hands: 'on', min: { 1: 3, 2: 4 },
      short: { 1: 'Set out the portion\'s 2 eggs, feta, herbs, 2 slices of bread. Tear the bread, toss in the oil.', 2: 'Set out the portions\' 4 eggs, feta, herbs, 4 slices of bread. Tear the bread, toss in the oil.' },
      text: {
        1: 'Set out what belongs to this portion: 2 eggs, the feta, herbs, 2 slices of bread.\nTear the bread into 1 inch chunks. Toss it with the oil in the large bowl.',
        2: 'Set out what belongs to these portions: 4 eggs, feta, herbs, 4 slices of bread.\nTear the bread into 1 inch chunks. Toss it with the oil in the large bowl.',
      },
      tools: ['bowl', 'spoons'],
      uses: [{ ing: 'oliveOil', g: { 1: 9, 2: 18 } }],
      why: 'Torn edges are rough, so they crisp more than cut ones.',
      wrong: [
        { sign: 'The sauce is past its eat-by day', fix: 'Throw it away. Making a new dinner from it does not restart the clock.' },
        { sign: 'The fresh things are gone', fix: 'Use 2 eggs, 40 g of feta and 2 slices of any bread for each person.' },
      ],
    },
    {
      id: 'toast', part: 'Bread', hands: 'on', min: 1,
      short: 'Bread in the left drawer, {timer:bread}.',
      text: 'Spread the bread in the left air fryer drawer, in one layer.\nToast for {timer:bread}.',
      pan: 'fryer',
      heat: { on: 'fryer', left: { food: 'Torn bread', setF: 350 } },
      cue: 'It smells like toast and the edges are deep gold.',
      timers: [{ id: 'bread', name: 'Bread', min: { 1: 7, 2: 8 } }],
      why: 'Dry, crisp bread drinks up soup without turning to paste.',
      wrong: [
        { sign: 'It browns unevenly', fix: 'Shake the drawer once, halfway through.' },
        { sign: 'It is browning too fast', fix: 'Take it out early. It crisps a little more as it cools.' },
      ],
    },
    {
      id: 'kale', part: 'Soup', hands: 'on', min: { 1: 2, 2: 3 },
      short: 'Strip the kale and slice it into thin ribbons. Cut the lemon into wedges.',
      text: 'Rinse the kale. Pull the leaves off the thick stems.\nStack the leaves and slice them into ribbons as wide as a pencil.\nCut the lemon into wedges.',
      tools: ['board', 'chefKnife'],
      uses: [
        { ing: 'kale', g: { 1: 50, 2: 100 }, cut: 'stems out, in thin ribbons' },
        { ing: 'lemon', g: { 1: 60, 2: 120 }, cut: 'in wedges', eaten: 0.35 },
      ],
      why: 'Thin ribbons turn tender in minutes. The stems would not.',
      wrong: [
        { sign: 'The leaves spring back up', fix: 'Roll them into a tight bundle, then slice across it.' },
        { sign: 'You find grit', fix: 'Swirl the leaves in a bowl of cold water and lift them out. The grit stays behind.' },
      ],
    },
    {
      id: 'soup', part: 'Soup', hands: 'on', min: { 1: 4, 2: 5 },
      short: { 1: 'Sauce, 250 g water and kale in the enamel pot, front-left, medium. Bubbling: {timer:soup}.', 2: 'Sauce, 450 g water and kale in the enamel pot, front-left, medium. Bubbling: {timer:soup}.' },
      text: {
        1: 'Put the packed sauce, 250 g of water and the kale in the enamel pot, front-left burner, medium.\nOnce it bubbles, cook for {timer:soup}. Stir now and then.',
        2: 'Put the packed sauce, 450 g of water and the kale in the enamel pot, front-left burner, medium.\nOnce it bubbles, cook for {timer:soup}. Stir now and then.',
      },
      pan: 'enamelPot', tools: ['woodenSpoon', 'scale'],
      heat: { on: 'burner', burner: 'front-left', level: 'medium', flame: 'Flames reaching halfway to the edge of the pot' },
      cue: 'Bubbles across the whole surface, and kale that turns dark and limp.',
      timers: [{ id: 'soup', name: 'Soup', min: 6 }],
      why: 'The sauce is packed with flavor already, so water is enough.',
      wrong: [
        { sign: 'It sticks to the bottom', fix: 'Turn the flame down and scrape with the wooden spoon.' },
        { sign: 'The kale floats on top', fix: 'Push it under. It sinks once it wilts.' },
      ],
    },
    {
      id: 'bread-out', part: 'Bread', hands: 'on', min: 2,
      short: 'Bread timer: air fryer off, bread out.',
      text: 'Bread timer rings: turn the air fryer off.\nSet the drawer on the trivet and tip the bread onto a plate. Do not cover it.',
      pan: 'fryer', tools: ['mitts', 'trivet', 'plate'],
      why: 'A cover traps steam and softens it.',
      wrong: [
        { sign: 'It is still soft in the middle', fix: 'Toast it 2 more minutes.' },
        { sign: 'The soup is boiling hard', fix: 'Turn the soup down first, then come back to the bread.' },
      ],
    },
    {
      id: 'beat', part: 'Eggs', hands: 'on', min: 2,
      short: { 1: 'Beat the 2 eggs in the small bowl. Wash your hands.', 2: 'Beat the 4 eggs in the small bowl. Wash your hands.' },
      text: {
        1: 'Crack the 2 eggs into the small bowl and beat with a fork until one color.\nThrow the shells away and wash your hands, 20 seconds.',
        2: 'Crack the 4 eggs into the small bowl and beat with a fork until one color.\nThrow the shells away and wash your hands, 20 seconds.',
      },
      tools: ['smallBowl'],
      why: 'Streaks of white make lumps. Well beaten egg makes smooth ribbons.',
      wrong: [
        { sign: 'Shell in the bowl', fix: 'Scoop it out with a bigger piece of shell.' },
        { sign: 'Egg dripped on the counter', fix: 'Wipe it up with hot soapy water before anything else goes there.' },
      ],
    },
    {
      id: 'check-soup', part: 'Soup', hands: 'on', min: 2,
      short: 'Soup timer: stir, probe for {temp:leftovers}. Turn to low.',
      text: 'Soup timer rings: stir well and probe the middle. It needs {temp:leftovers}.\nThen turn down to low, so it bubbles gently.',
      pan: 'enamelPot', tools: ['thermometer', 'woodenSpoon'],
      heat: { on: 'burner', burner: 'front-left', level: 'low', flame: 'The smallest steady flame' },
      cue: 'A few small bubbles breaking at a time.',
      check: { temp: 'leftovers', probe: 'Tip in the middle of the soup, not touching the bottom.' },
      why: 'Heat it fully now, before the eggs. They need only a gentle bubble.',
      wrong: [
        { sign: 'It reads low', fix: 'Keep it at medium for 2 more minutes, stir and check again.' },
        { sign: 'It is as thick as sauce', fix: 'Stir in water, a few spoonfuls at a time, until it pours off the spoon.' },
      ],
    },
    {
      id: 'taste-soup', part: 'Soup', hands: 'on', min: 1, kind: 'taste',
      short: 'Taste before the eggs: smoky, sweet, a little thin.',
      text: 'Taste the soup before the raw egg goes in.\nIt should be smoky and sweet, and a little thin. Egg and bread will thicken it.',
      why: 'Fix the salt now, because stirring later breaks up the ribbons.',
      wrong: [
        { sign: 'Flat', fix: 'Add a small pinch of salt. Go easy, the feta is salty.' },
        { sign: 'Harsh', fix: 'Add a pinch of sugar.' },
        { sign: 'Dull', fix: 'Add a pinch of red pepper flakes.' },
      ],
    },
    {
      id: 'ribbons', part: 'Eggs', hands: 'on', min: 3,
      short: 'Stir in a slow circle, pour the egg in a thin line. Wait 1 minute. Egg set, soup {temp:eggDish}.',
      text: 'Stir the soup in a slow circle. Pour the egg in, in a thin line.\nStop stirring for 1 minute.\nProbe the soup: at least {temp:eggDish}, egg set. Burner off.',
      pan: 'enamelPot', tools: ['woodenSpoon', 'smallBowl', 'thermometer'],
      heat: { on: 'burner', burner: 'front-left', level: 'low', flame: 'The smallest steady flame' },
      cue: 'Pale, soft ribbons float up. No liquid egg is left and the soup is not cloudy.',
      check: { temp: 'eggDish', probe: 'Tip in the middle of the soup, near the thickest clump of egg.' },
      why: 'Egg sets the moment it meets hot soup. Leaving it alone keeps the ribbons long.',
      wrong: [
        { sign: 'The soup turns cloudy with tiny bits', fix: 'It was stirred too fast. It tastes the same. Stir more slowly next time.' },
        { sign: 'The egg looks wet, or it reads low', fix: 'Burner on low, lid on for 1 more minute. Wash the probe, then check again.' },
        { sign: 'The egg sinks and sticks', fix: 'Slide the wooden spoon along the bottom once, gently.' },
      ],
    },
    {
      id: 'taste', part: 'Soup', hands: 'on', min: 2, kind: 'taste',
      short: 'Wash the egg bowl. Squeeze in half the lemon. Taste: smoky, then bright.',
      text: 'Wash the egg bowl, the spoon and your hands.\nSqueeze half the lemon wedges into the soup. Taste with a clean spoon. It should be smoky, then bright.',
      tools: ['smallBowl', 'woodenSpoon'],
      why: 'Lemon is what makes it taste like a new dinner.',
      wrong: [
        { sign: 'Flat', fix: 'Add a small pinch of salt.' },
        { sign: 'Heavy', fix: 'Squeeze in another lemon wedge.' },
        { sign: 'Too sour', fix: 'Stir in a small spoon of olive oil.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 2, kind: 'plate',
      short: 'Half the bread, soup over it, then feta, herbs and the rest of the bread.',
      text: 'Put half the bread in a deep bowl and ladle the soup over it.\nTear the herbs. Add the feta, herbs and the rest of the bread on top.',
      tools: ['ladle'],
      why: 'Bread below turns soft and thick. Bread on top stays crunchy.',
      wrong: [
        { sign: 'The bread soaks up all the soup', fix: 'Add a splash of hot water at the edge of the bowl.' },
        { sign: 'The herbs are limp', fix: 'Pick the best leaves and use extra lemon instead.' },
      ],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 20, kind: 'eat',
      short: 'Eat while the top is crunchy. Finish it today.',
      text: 'Sit down and eat while the top is crunchy. Squeeze over the last of the lemon.\nFinish it tonight. The sauce has now been reheated once.',
      wrong: [
        { sign: 'There is some left', fix: 'Do not save it. The sauce keeps its original eat-by day and should not be reheated twice.' },
        { sign: 'It needs something', fix: 'Add lemon first, then a pinch of pepper flakes.' },
      ],
    },
  ],
  cookedG: { 1: 770, 2: 1510 },
  plating: [
    'Half the bread at the bottom of the bowl.',
    'Soup over it, ribbons on top.',
    'Feta in the center, herbs around it.',
    'The rest of the bread last, piled high.',
  ],
  sources: [
    { name: "America's Test Kitchen: How to Make Egg Ribbons in Soup", url: 'https://www.americastestkitchen.com/articles/7299-how-to-make-egg-ribbons-in-soup' },
    { name: 'Once Upon a Chef: Stracciatella Soup', url: 'https://www.onceuponachef.com/recipes/stracciatella-soup-italian-egg-drop-soup.html' },
    { name: 'The Kitchn: Stracciatella Soup', url: 'https://www.thekitchn.com/stracciatella-soup-recipe-23230265' },
  ],
} satisfies Recipe;
