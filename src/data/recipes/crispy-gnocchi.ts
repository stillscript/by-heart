import type { Recipe } from '../types.ts';
import { washMeat } from '../parts.ts';

const medium = { on: 'burner', burner: 'front-left', level: 'medium', flame: 'Flames reaching halfway to the edge of the pan' } as const;

// The recipe sites were read through search results, not opened as full pages. Reread them before setting `tested`.
export default {
  id: 'crispy-gnocchi',
  name: 'Crispy Gnocchi with Sausage and Tomatoes',
  line: 'Shelf-stable gnocchi fried golden with no boiling, with browned sausage, burst tomatoes, spinach and lemon.',
  tag: 'F',
  shelf: 'tj',
  level: 1,
  skills: ['Browning sausage', 'Crisping gnocchi without boiling', 'Bursting tomatoes into a sauce'],
  tested: false,
  methods: ['stove'],
  scaleNote: {
    stove: {
      1: 'One plate, about a quarter of a pack of gnocchi. The rest keeps in the fridge as long as the pack says.',
      2: 'Two plates, about half a pack of gnocchi, in one layer.',
      4: 'Four plates. The gnocchi fry in two rounds, because crowded gnocchi go soft.',
    },
  },
  steps: [
    {
      id: 'chop', part: 'Vegetables', hands: 'on', min: { 1: 4, 2: 5, 4: 7 },
      short: 'Slice the garlic thin, halve the tomatoes, grate the Parmesan and lemon skin. Lemon in wedges.',
      text: 'Slice the garlic thin and halve the tomatoes. Grate the Parmesan.\nGrate the yellow skin off the lemon, then cut the lemon into wedges.',
      tools: ['board', 'chefKnife', 'zester'],
      uses: [
        { ing: 'garlic', g: { 1: 7, 2: 12, 4: 24 }, cut: 'in thin slices' },
        { ing: 'cherryTomatoes', g: { 1: 150, 2: 300, 4: 600 }, cut: 'halved' },
        { ing: 'parmesan', g: { 1: 6, 2: 12, 4: 24 }, cut: 'finely grated' },
        { ing: 'lemon', g: { 1: 40, 2: 60, 4: 120 }, cut: 'skin grated, then in wedges', eaten: 0.35 },
      ],
      why: 'Everything is ready before the raw sausage comes out.',
      wrong: [{ sign: 'White shows on the lemon', fix: 'Stop there and turn it. The white part is bitter.' }],
    },
    {
      id: 'sausage', part: 'Sausage', hands: 'on', raw: true, min: { 1: 4, 2: 5, 4: 7 },
      short: 'Squeeze the sausage out of its skin into the cold skillet. Front-left, medium. Break it up, {timer:sausage}.',
      text: 'Squeeze the sausage out of its skin into the skillet. Front-left burner, medium.\nBreak it into small pieces, then leave it to brown for {timer:sausage}.',
      pan: 'skillet', tools: ['shears', 'woodenSpoon'],
      heat: medium,
      cue: 'A steady sizzle, and dark brown spots underneath.',
      uses: [{ ing: 'italianSausage', g: { 1: 85, 2: 165, 4: 330 }, eaten: 0.9 }],
      timers: [{ id: 'sausage', name: 'Sausage', min: { 1: 4, 2: 4, 4: 5 } }],
      why: 'It starts in a cold pan, so its fat melts out. That fat fries the gnocchi.',
      wrong: [
        { sign: 'It will not come out', fix: 'Cut the skin along its length with scissors and peel it off.' },
        { sign: 'It smokes', fix: 'Turn the flame down a little and put the fan on.' },
      ],
    },
    washMeat('sausage'),
    {
      id: 'sausage-out', part: 'Sausage', hands: 'on', min: 3,
      short: 'Sausage timer: turn, 2 more minutes, no pink. Pile up, probe: {temp:ground}. Into a clean bowl.',
      text: 'Sausage timer rings: turn the pieces and cook 2 more minutes, until no pink is left.\nProbe a pile. Safe minimum {temp:ground}. Lift it into a clean bowl, leave the fat.',
      pan: 'skillet', tools: ['thermometer', 'slottedSpoon', 'bowl'],
      heat: medium,
      cue: 'Brown and crumbly, with a thin layer of fat in the pan.',
      check: { temp: 'ground', probe: 'Into the middle of a small pile of the biggest pieces, not touching the pan.' },
      wrong: [
        { sign: 'It reads low', fix: 'Spread it out for 1 more minute. Wash the probe, then check again.' },
        { sign: 'A deep pool of fat', fix: 'Leave about a spoonful for each portion. Lift out the rest into a cup, never down the sink.' },
      ],
    },
    {
      id: 'gnocchi', part: 'Gnocchi', hands: 'on', min: 5,
      short: { 1: 'Oil, gnocchi in one layer, straight from the pack. Medium, {timer:gnocchi}. Do not stir.', 2: 'Oil, gnocchi in one layer, straight from the pack. Medium, {timer:gnocchi}. Do not stir.', 4: 'Half the oil, half the gnocchi, one layer. Medium, {timer:gnocchi}. Do not stir.' },
      text: {
        1: 'Add the oil. Break the gnocchi apart and lay them in one layer, straight from the pack.\nMedium, for {timer:gnocchi}. Do not stir.',
        2: 'Add the oil. Break the gnocchi apart and lay them in one layer, straight from the pack.\nMedium, for {timer:gnocchi}. Do not stir.',
        4: 'Add half the oil. Break half the gnocchi apart into one layer, straight from the pack.\nMedium, for {timer:gnocchi}. Do not stir.',
      },
      pan: 'skillet',
      heat: medium,
      cue: 'A quiet, steady sizzle. The undersides turn golden and slide when you shake the pan.',
      uses: [
        { ing: 'oliveOil', g: { 1: 7, 2: 13.5, 4: 27 } },
        { ing: 'gnocchi', g: { 1: 110, 2: 220, 4: 440 } },
      ],
      timers: [{ id: 'gnocchi', name: 'Gnocchi', min: 4 }],
      why: 'These are cooked before they are packed. Boiling only makes them wet, and wet things do not crisp.',
      wrong: [
        { sign: 'They stick to the pan', fix: 'Leave them 1 more minute. A golden crust lets go on its own.' },
        { sign: 'They stick to each other', fix: 'Pull them apart with your fingers before they go in. Do not rinse them.' },
        { sign: 'Pale after 4 minutes', fix: 'The pan was not hot enough. Give them 2 more minutes.' },
      ],
    },
    {
      id: 'turn', part: 'Gnocchi', hands: 'on', min: { 1: 3, 2: 3, 4: 10 },
      short: { 1: 'Gnocchi timer: turn, 2 to 3 minutes more. In with the sausage.', 2: 'Gnocchi timer: turn, 2 to 3 minutes more. In with the sausage.', 4: 'Gnocchi timer: turn, 2 to 3 minutes. In with the sausage. Repeat with the rest.' },
      text: {
        1: 'Gnocchi timer rings: turn them and cook 2 to 3 minutes more.\nMove them to the bowl with the sausage.',
        2: 'Gnocchi timer rings: turn them and cook 2 to 3 minutes more.\nMove them to the bowl with the sausage.',
        4: 'Gnocchi timer rings: turn them, 2 to 3 minutes more. Move them to the bowl with the sausage.\nRepeat with the rest of the oil and gnocchi: 4 minutes, turn, 2 to 3 minutes.',
      },
      pan: 'skillet', tools: ['spatula'],
      heat: medium,
      cue: 'Golden on two sides, and still soft when you press one.',
      wrong: [
        { sign: 'They soak up all the oil', fix: 'Add another small spoonful. Dry gnocchi scorch.' },
        { sign: 'Hard and chewy', fix: 'They went too long. The tomato juice will soften them again.' },
      ],
    },
    {
      id: 'taste-gnocchi', part: 'Gnocchi', hands: 'on', min: 1, kind: 'taste',
      short: 'Burner off. Taste one: crisp shell, soft middle, already salty.',
      text: 'Burner off. Let one cool for a moment, then taste it.\nIt should have a thin crisp shell and a soft middle, and it is already quite salty.',
      why: 'Packed gnocchi and sausage bring all the salt, so this dish adds none.',
      wrong: [
        { sign: 'Gummy inside', fix: 'Burner back on medium. The rest need 1 to 2 more minutes in the pan. Then burner off.' },
        { sign: 'Very salty', fix: 'Use less Parmesan at the end, and more lemon.' },
      ],
    },
    {
      id: 'tomatoes', part: 'Vegetables', hands: 'on', min: { 1: 5, 2: 6, 4: 8 },
      short: 'Medium. Tomatoes, garlic, pepper flakes, 4 to 6 minutes. Press some flat, until juicy.',
      text: 'Burner on medium. Add the tomatoes, garlic and pepper flakes, away from you, for 4 to 6 minutes.\nPress some flat with the spoon, until there is a juicy sauce.',
      pan: 'skillet', tools: ['woodenSpoon'],
      heat: medium,
      cue: 'The skins wrinkle, and red juice bubbles in the bottom of the pan.',
      uses: [{ ing: 'chiliFlakes', g: { 1: 0.2, 2: 0.4, 4: 0.7 } }],
      why: 'The juice lifts the brown bits off the pan. That is the whole sauce.',
      wrong: [
        { sign: 'No juice', fix: 'Add 2 spoonfuls of water, lid on for 1 minute, then press them again.' },
        { sign: 'The garlic browns quickly', fix: 'Stir, and turn the flame down a little.' },
      ],
    },
    {
      id: 'spinach', part: 'Vegetables', hands: 'on', min: 3,
      short: 'Spinach, 1 minute. Gnocchi and sausage back in, fold 1 minute until hot. Burner off.',
      text: 'Fold in the spinach for 1 minute, until just soft.\nTip the gnocchi and sausage back in and fold for 1 minute, until hot. Burner off.',
      pan: 'skillet', tools: ['woodenSpoon'],
      heat: medium,
      cue: 'Everything is shiny, and the gnocchi are still golden, not red.',
      uses: [{ ing: 'spinach', g: { 1: 60, 2: 120, 4: 240 } }],
      why: 'The gnocchi go back in last, so they keep their crust.',
      wrong: [
        { sign: 'It is watery', fix: 'Let the spinach and tomatoes bubble 1 more minute before the gnocchi go in.' },
        { sign: 'It is dry', fix: 'Add a spoonful of water and a few drops of olive oil.' },
      ],
    },
    {
      id: 'taste', part: 'Vegetables', hands: 'on', min: 1, kind: 'taste',
      short: 'Lemon skin and a squeeze of juice. Taste: savory, sweet tomato, then bright.',
      text: 'Stir in the grated lemon skin and squeeze in half the lemon. Taste.\nIt should be savory from the sausage, sweet from the tomato, then bright.',
      why: 'Sausage and potato are heavy. Lemon is what makes you want a second bite.',
      wrong: [
        { sign: 'Heavy', fix: 'More lemon.' },
        { sign: 'Sour', fix: 'A few drops of olive oil round it off.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 2, kind: 'plate',
      short: 'Warm plate. Golden sides up. Parmesan, black pepper, lemon.',
      text: 'Spoon it onto the plate and turn some golden sides up.\nParmesan and black pepper on top, a wedge of lemon beside it.',
      tools: ['plate'],
      uses: [{ ing: 'blackPepper', g: { 1: 0.3, 2: 0.6, 4: 1.2 } }],
      why: 'The crust is what you worked for, so let it show.',
      wrong: [{ sign: 'It looks messy', fix: 'Wipe the rim of the plate with a damp paper towel.' }],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 20, kind: 'eat',
      short: 'Eat right away.',
      text: 'Sit down and eat right away, while the gnocchi are crisp.',
      wrong: [{ sign: 'Some is left over', fix: 'Fridge within 2 hours. Eat it by {day:3}, crisped in the skillet to {temp:leftovers}.' }],
    },
  ],
  cookedG: { 1: 370, 2: 725, 4: 1440 },
  swaps: [
    { out: 'spinach', in: 'arugula', ratio: 0.7, note: 'Peppery. Fold it in with the burner off, so it only wilts.', text: { spinach: 'Let the tomatoes bubble for 1 minute. Tip the gnocchi and sausage back in and fold for 1 minute, until hot.\nBurner off. Fold in the arugula until it wilts.' } },
  ],
  plating: ['Spread it wide, not piled high.', 'Golden sides of the gnocchi up.', 'Tomatoes and green leaves showing.', 'Parmesan last, lemon beside it.'],
  sources: [
    { name: "America's Test Kitchen: Crispy Pan-Fried Gnocchi with Cherry Tomatoes", url: 'https://www.americastestkitchen.com/recipes/17041-crispy-pan-fried-gnocchi-with-cherry-tomatoes-zucchini-and-feta' },
    { name: 'Eat Healthy 365: Gnocchi with Italian Sausage Skillet', url: 'https://eathealthy365.com/gnocchi-with-italian-sausage-skillet/' },
    { name: 'Ambitious Kitchen: One Pan Tomato Gnocchi', url: 'https://ambitiouskitchen.com/one-pan-tomato-gnocchi' },
    { name: 'FoodSafety.gov: Safe Minimum Internal Temperatures', url: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures' },
  ],
} satisfies Recipe;
