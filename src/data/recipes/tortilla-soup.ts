import type { Recipe } from '../types.ts';
import { label, packUp } from '../parts.ts';

const simmering = { on: 'burner', burner: 'front-left', level: 'medium', flame: 'Flames just reaching the edge of the pot' } as const;

const LATER = "Chop the onion into pieces the size of a pea, and the garlic finely. Drain and rinse the beans.\nCut the lime into wedges. Chop only tonight's cilantro.";

// The recipe sites were read through search results, not opened as full pages. Reread them before setting `tested`.
export default {
  id: 'tortilla-soup',
  name: 'Rotisserie Chicken Tortilla Soup',
  line: 'A smoky red broth made from a jar of salsa, with chicken, black beans and corn, under crushed chips and lime.',
  tag: 'B',
  shelf: 'costco',
  level: 1,
  skills: ['Building a fast broth', 'Cooking spices in fat', 'Balancing with lime'],
  lunch: true,
  packs: true,
  tested: false,
  keeps: 2,
  methods: ['stove'],
  scaleNote: {
    stove: {
      1: 'One bowl, with nothing left over but some beans and broth.',
      2: 'Two bowls. Serve two, or eat one and pack one.',
      4: 'Four bowls, from a bit less than half the chicken. Eat one or two and pack the rest.',
    },
  },
  steps: [
    {
      id: 'chop', part: 'Soup', hands: 'on', min: { 1: 5, 2: 6, 4: 8 },
      short: 'Chop the onion small, the garlic finely. Drain and rinse the beans. Lime in wedges, chop the cilantro.',
      text: {
        1: 'Chop the onion into pieces the size of a pea, and the garlic finely.\nCut the lime into wedges and chop the cilantro. Drain and rinse the beans.',
        2: LATER,
        4: LATER,
      },
      tools: ['board', 'chefKnife', 'canOpener', 'colander'],
      uses: [
        { ing: 'onion', g: { 1: 50, 2: 100, 4: 200 }, cut: 'in small pieces' },
        { ing: 'garlic', g: { 1: 5, 2: 10, 4: 20 }, cut: 'finely chopped' },
        { ing: 'lime', g: { 1: 35, 2: 70, 4: 140 }, cut: 'in wedges', eaten: 0.35 },
        { ing: 'cilantro', g: { 1: 5, 2: 10, 4: 20 }, cut: 'roughly chopped' },
        { ing: 'blackBeans', g: { 1: 50, 2: 100, 4: 200 }, cut: 'drained and rinsed' },
      ],
      wrong: [{ sign: 'You are packing some of this', fix: 'Keep that share of the lime and cilantro whole for later.' }],
    },
    {
      id: 'chicken', part: 'Chicken', hands: 'on', min: { 1: 4, 2: 5, 4: 7 },
      short: { 1: 'Pull 90 g of chicken into bite-size pieces, no skin. Pieces and the rest of the bird in the fridge.', 2: 'Pull 180 g of chicken into bite-size pieces, no skin. Pieces and the rest of the bird in the fridge.', 4: 'Pull 360 g of chicken into bite-size pieces, no skin. Pieces and the rest of the bird in the fridge.' },
      text: {
        1: 'Wash your hands. Pull 90 g of chicken into bite-size pieces, no skin or bones.\nPut the pieces in the fridge until the soup is ready. Box the rest and chill it too.',
        2: 'Wash your hands. Pull 180 g of chicken into bite-size pieces, no skin or bones.\nPut the pieces in the fridge until the soup is ready. Box the rest and chill it too.',
        4: 'Wash your hands. Pull 360 g of chicken into bite-size pieces, no skin or bones.\nPut the pieces in the fridge until the soup is ready. Box the rest and chill it too.',
      },
      tools: ['board', 'scale', 'smallBowl'],
      uses: [{ ing: 'rotisserieChicken', g: { 1: 90, 2: 180, 4: 360 }, cut: 'in bite-size pieces, no skin or bones' }],
      why: 'Dark meat is best here. It stays juicy in hot broth.',
      wrong: [
        { sign: 'You bought it more than a day ago', fix: 'Eat this today and pack nothing. More than 3 days since you bought it: throw it away.' },
        { sign: 'There is less chicken than that', fix: 'Use what is left, and add a few more beans.' },
        { sign: 'It was out of the fridge for over 2 hours', fix: 'Throw it away. Heating it again does not make it safe.' },
      ],
    },
    {
      id: 'onion', part: 'Soup', hands: 'on', min: { 1: 5, 2: 6, 4: 7 },
      short: 'Oil and onion in the enamel pot, front-left, medium, 4 to 6 minutes, until soft.',
      text: 'Heat the oil in the enamel pot, front-left burner, medium.\nCook the onion for 4 to 6 minutes, stirring now and then, until soft.',
      pan: 'enamelPot', tools: ['woodenSpoon'],
      heat: simmering,
      cue: 'The onion is see-through and bends, with a little gold at the edges.',
      uses: [{ ing: 'neutralOil', g: { 1: 6, 2: 9, 4: 15 } }],
      why: 'Soft onion gives the broth sweetness. Crunchy onion never softens once acid goes in.',
      wrong: [
        { sign: 'It browns quickly', fix: 'Turn the flame down and add a spoonful of water.' },
        { sign: 'It still looks white', fix: 'Give it 2 more minutes before you go on.' },
      ],
    },
    {
      id: 'spices', part: 'Soup', hands: 'on', min: 2,
      short: 'Garlic, chili powder, cumin, smoked paprika. Stir for 1 minute.',
      text: 'Add the garlic, chili powder, cumin and smoked paprika.\nStir for 1 minute, scraping the bottom.',
      pan: 'enamelPot', tools: ['woodenSpoon', 'spoons'],
      heat: simmering,
      cue: 'The smell gets much stronger, and the oil turns red.',
      uses: [
        { ing: 'chiliPowder', g: { 1: 1.4, 2: 2.7, 4: 5.4 } },
        { ing: 'cumin', g: { 1: 1.1, 2: 2.1, 4: 4.2 } },
        { ing: 'smokedPaprika', g: { 1: 0.6, 2: 1.2, 4: 2.3 } },
      ],
      why: 'Spices give their flavor to hot fat. Added to broth, they taste dusty.',
      wrong: [
        { sign: 'It darkens fast', fix: 'Go straight to the next step. The salsa stops it.' },
        { sign: 'It is dry and clumpy', fix: 'Add a small spoonful of oil.' },
      ],
    },
    {
      id: 'broth', part: 'Soup', hands: 'on', min: { 1: 3, 2: 5, 4: 8 },
      short: { 1: 'Salsa, 1 minute. Broth, 220 g water, beans, corn. Wait for bubbles.', 2: 'Salsa, 1 minute. Broth, 395 g water, beans, corn. Wait for bubbles.', 4: 'Salsa, 2 minutes. Broth, 710 g water, beans, corn. Wait for bubbles.' },
      text: {
        1: 'Stir in the salsa and let it bubble for 1 minute, until thick.\nAdd the broth, 220 g of water, the beans and the corn. Wait until it bubbles.',
        2: 'Stir in the salsa and let it bubble for 1 minute, until thick.\nAdd the broth, 395 g of water, the beans and the corn. Wait until it bubbles.',
        4: 'Stir in the salsa and let it bubble for 2 minutes, until thick.\nAdd the broth, 710 g of water, the beans and the corn. Wait until it bubbles.',
      },
      pan: 'enamelPot', tools: ['woodenSpoon', 'scale'],
      heat: simmering,
      cue: 'Bubbles break all over the top.',
      uses: [
        { ing: 'salsa', g: { 1: 60, 2: 120, 4: 240 } },
        { ing: 'stock', g: { 1: 100, 2: 180, 4: 340 } },
        { ing: 'corn', g: { 1: 60, 2: 120, 4: 240 } },
      ],
      why: 'Salsa, beans and chicken bring plenty of salt, so most of the liquid is water.',
      wrong: [
        { sign: 'It takes a long time to bubble', fix: 'Put the lid on until it does.' },
        { sign: 'It spits', fix: 'Turn the flame down a little and stir.' },
      ],
    },
    {
      id: 'simmer', part: 'Soup', hands: 'off', min: 10,
      short: 'Low, lid slightly open, {timer:soup}. Grate the cheese.',
      text: 'Turn the flame to low and rest the lid on top, slightly open.\nCook for {timer:soup}. Grate the cheese and clear up while you wait.',
      pan: 'enamelPot',
      heat: { on: 'burner', burner: 'front-left', level: 'low', flame: 'Small flames, just enough to keep a few bubbles' },
      cue: 'A few slow bubbles, and the broth turns deeper red.',
      timers: [{ id: 'soup', name: 'Soup', min: 10 }],
      why: 'Ten minutes is enough for separate things to start tasting like one soup.',
      wrong: [
        { sign: 'It boils hard', fix: 'Turn it down. Hard boiling breaks up the beans and drives off the broth.' },
        { sign: 'No bubbles at all', fix: 'Turn it up a touch until you see a few.' },
      ],
    },
    {
      id: 'taste', part: 'Soup', hands: 'on', min: 1, kind: 'taste',
      short: 'Soup timer: taste the broth. Smoky, savory, a little sharp. It will taste thin, for now.',
      text: 'Soup timer rings: taste the broth on its own.\nIt should be smoky and savory, and a little sharp from the salsa.',
      why: 'Tasted before the chicken and lime, you learn what each one adds.',
      wrong: [
        { sign: 'Watery', fix: 'Take the lid off and turn it up to medium for 5 minutes.' },
        { sign: 'Too hot', fix: 'A spoonful of plain yogurt in the bowl calms it.' },
      ],
    },
    {
      id: 'add', part: 'Chicken', hands: 'on', min: { 1: 4, 2: 5, 4: 6 },
      short: 'Chicken in, medium, 3 to 5 minutes. A big piece must read {temp:leftovers}. Burner off.',
      text: 'Add the chicken. Medium for 3 to 5 minutes, until it bubbles again.\nLift out a big piece and probe it. It must reach {temp:leftovers}. Then burner off.',
      pan: 'enamelPot', tools: ['thermometer', 'ladle'],
      heat: simmering,
      cue: 'The whole pot is steaming, with bubbles at the edge.',
      check: { temp: 'leftovers', probe: 'Into the middle of the biggest piece, lifted out on the ladle.' },
      why: 'It is cooked already. Boiled for longer, it turns dry and stringy, even in soup.',
      wrong: [
        { sign: 'It reads low', fix: 'Give it 2 more minutes, then check again.' },
        { sign: 'It fell into threads', fix: 'That is fine here, and very common in this soup.' },
      ],
    },
    {
      id: 'lime', part: 'Soup', hands: 'on', min: 1, kind: 'taste',
      short: 'Squeeze in half the lime. Taste again: brighter, less salty.',
      text: 'Squeeze half the lime wedges into the pot and stir. Taste again.\nIt should jump: brighter and lighter, with the chicken clearer.',
      why: 'Acid wakes up a soup that already has enough salt.',
      wrong: [
        { sign: 'Still flat', fix: 'Add a small pinch of salt, stir, and taste once more.' },
        { sign: 'Too sour', fix: 'Stir in a pinch of sugar.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 2, kind: 'plate',
      short: 'Crush chips in the bowl, soup over, cheese, whole chips, cilantro, lime.',
      text: 'Crush half the chips into the bowl and ladle the soup over.\nTop with the cheese, the other chips, the cilantro and a lime wedge.',
      tools: ['ladle', 'zester', 'plate'],
      uses: [
        { ing: 'tortillaChips', g: { 1: 25, 2: 50, 4: 100 } },
        { ing: 'cheddar', g: { 1: 15, 2: 30, 4: 60 }, cut: 'finely grated' },
      ],
      why: 'Chips at the bottom go soft and thicken the soup. The ones on top stay crisp.',
      wrong: [{ sign: 'The chips went soggy', fix: 'Add a few more by the handful as you eat.' }],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 20, kind: 'eat',
      short: 'Eat right away, while the top is crisp.',
      text: 'Sit down and eat right away, while the chips on top are crisp.',
      wrong: [{ sign: 'It needs something', fix: 'Lime first. Then sliced avocado, if you have one.' }],
    },
    packUp('Soup', 'Keep chips, cheese and lime apart.'),
    label(2),
  ],
  cookedG: { 1: 660, 2: 1270, 4: 2440 },
  swaps: [
    { out: 'cheddar', in: 'greekYogurt', ratio: 1, note: 'A cool spoonful in place of cheese, with far less fat.', lighter: true, text: { plate: 'Crush half the chips into the bowl and ladle the soup over.\nTop with a spoonful of yogurt, the other chips, the cilantro and a lime wedge.' } },
  ],
  freeze: 'Freeze one or two portions today, once cold, in lidded boxes with an inch of space on top. Thaw overnight in the fridge.',
  plating: ['A deep bowl, filled two thirds.', 'Chips standing up at one side.', 'Cheese in the middle, where it melts.', 'Cilantro last, lime on the rim.'],
  reheat: [
    'Pour the soup into the saucepan, front-left burner, medium, for about 6 minutes, until it bubbles all over. Stir once or twice.',
    'Probe a big piece of chicken. It must reach {temp:leftovers}.',
    'Squeeze in fresh lime. It fades in the fridge.',
    'Top with fresh chips, cheese and cilantro.',
  ],
  sources: [
    { name: 'Laura Fuentes: Rotisserie Chicken Tortilla Soup', url: 'https://www.laurafuentes.com/rotisserie-chicken-tortilla-soup/' },
    { name: 'Smitten Kitchen: Simple Chicken Tortilla Soup', url: 'https://smittenkitchen.com/2022/03/simple-chicken-tortilla-soup/' },
    { name: 'Peas and Crayons: Rotisserie Chicken Tortilla Soup', url: 'https://peasandcrayons.com/rotisserie-chicken-tortilla-soup/' },
    { name: 'FoodSafety.gov: Safe Minimum Internal Temperatures', url: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures' },
  ],
} satisfies Recipe;
