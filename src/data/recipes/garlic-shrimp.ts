import type { Recipe } from '../types.ts';

export default {
  id: 'garlic-shrimp',
  name: 'Garlic Butter Shrimp with Rice',
  line: 'Juicy shrimp in lemon garlic butter, soft rice to catch it, and green broccolini.',
  tag: 'F',
  level: 1,
  skills: ['Cooking shrimp without toughening it', 'Steaming rice', 'Making a butter sauce'],
  tested: false,
  methods: ['stove'],
  scaleNote: {
    stove: {
      1: 'One portion. The shrimp fit in one layer.',
      2: 'Two portions. The shrimp fit in one layer in a wide skillet.',
      4: 'Four portions. The shrimp cook in two batches, because a crowded pan boils them.',
    },
  },
  steps: [
    {
      id: 'thaw', part: 'Shrimp', hands: 'on', min: 1,
      short: 'Shrimp thawed? If not: sealed bag, cold water, 20 minutes first.',
      text: 'Check that the shrimp are thawed, then put them back in the fridge.\nStill frozen? Seal them in a bag and hold it under cold water in a bowl for 20 minutes first.',
      tools: ['bowl'],
      why: 'Icy shrimp leak water and boil in the pan. Warm water thaws the outside too far.',
      wrong: [
        { sign: 'Still hard after 20 minutes', fix: 'Change the water for fresh cold water and wait 10 more minutes. Cook them right after.' },
        { sign: 'They are already pink', fix: 'They are precooked and turn rubbery if cooked again. Warm them in the finished sauce for 1 minute instead, until they steam.' },
        { sign: 'A strong, sour or ammonia smell', fix: 'Throw them away. Fresh shrimp smell of the sea, or of nothing.' },
      ],
    },

    // Rice first, because it takes longest and needs no attention.
    {
      id: 'rice-boil', part: 'Rice', hands: 'on', min: { 1: 5, 2: 7, 4: 10 },
      short: { 1: 'Rice, salt, 130 g water. Center burner, bring to a boil.', 2: 'Rice, salt, 240 g water. Center burner, bring to a boil.', 4: 'Rice, salt, 460 g water. Center burner, bring to a boil.' },
      text: {
        1: 'Weigh the rice, salt and 130 g of cold water into the saucepan.\nHeat it on the center burner until it boils.',
        2: 'Weigh the rice, salt and 240 g of cold water into the saucepan.\nHeat it on the center burner until it boils.',
        4: 'Weigh the rice, salt and 460 g of cold water into the saucepan.\nHeat it on the center burner until it boils.',
      },
      pan: 'saucepan', tools: ['scale', 'spoons'],
      heat: { on: 'burner', burner: 'center', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'Bubbles all over the top, not only around the edge.',
      uses: [{ ing: 'jasmineRice', g: { 1: 75, 2: 150, 4: 300 } }, { ing: 'kosherSalt', g: { 1: 0.7, 2: 1.4, 4: 2.8 } }],
      why: 'Weighing the water matters more than anything else. Rice soaks up exactly what you give it.',
      wrong: [
        { sign: 'Foam climbs up the side', fix: 'Lift the pan off the burner for a few seconds and stir. Then go to the next step.' },
        { sign: 'You added too much water', fix: 'Spoon some out now, before it boils. The scale tells you how much.' },
      ],
    },
    {
      id: 'rice-low', part: 'Rice', hands: 'on', min: 1,
      short: 'Stir once. Lid on. Lowest flame for {timer:rice}.',
      text: 'Stir once, scraping the bottom. Cover with a lid, or foil pressed tight around the rim.\nTurn the flame to low for {timer:rice}.',
      pan: 'saucepan', tools: ['woodenSpoon', 'foil'],
      heat: { on: 'burner', burner: 'center', level: 'low', flame: 'The smallest flame that stays lit' },
      cue: 'A faint ticking, and a little steam at the edge of the lid.',
      timers: [{ id: 'rice', name: 'Rice', min: { 1: 11, 2: 12, 4: 13 } }],
      why: 'The steam under the lid does the cooking. Every peek lets it out.',
      wrong: [
        { sign: 'It boils over', fix: 'Move the pan off the burner for a few seconds. The flame is too big, so turn it lower.' },
        { sign: 'It smells toasted', fix: 'Turn the heat off now and leave the lid on. The steam will finish it, and only the bottom is brown.' },
      ],
    },

    // All the knife work, before any raw shrimp.
    {
      id: 'garlic', part: 'Sauce', hands: 'on', min: { 1: 4, 2: 5, 4: 7 },
      short: 'Chop the garlic finely.',
      text: 'Lay the knife flat on each garlic clove and press until it cracks. Pull off the skin.\nChop the garlic into crumbs, like coarse sand.',
      tools: ['board', 'chefKnife'],
      uses: [{ ing: 'garlic', g: { 1: 15, 2: 25, 4: 45 }, cut: 'finely chopped' }],
      why: 'Fine garlic flavors all of the butter. Uneven pieces burn before the big ones soften.',
      wrong: [
        { sign: 'The skin will not come off', fix: 'Press harder until you hear a crack. Then cut off the hard root end and peel from there.' },
        { sign: 'Garlic sticks to the knife', fix: 'Wipe it off with a paper towel, along the flat side and away from the edge.' },
      ],
    },
    {
      id: 'lemon', part: 'Sauce', hands: 'on', min: { 1: 3, 2: 3, 4: 5 },
      short: { 1: 'Chop the parsley. Half lemon in 2 wedges.', 2: 'Chop the parsley. Lemon in 4 wedges.', 4: 'Chop the parsley. Lemons in 4 wedges each.' },
      text: {
        1: 'Rinse and dry the parsley and lemon. Chop the parsley leaves finely.\nCut the lemon half into 2 wedges.',
        2: 'Rinse and dry the parsley and lemon. Chop the parsley leaves finely.\nCut the lemon into 4 wedges.',
        4: 'Rinse and dry the parsley and both lemons. Chop the parsley leaves finely.\nCut each lemon into 4 wedges.',
      },
      tools: ['board', 'chefKnife'],
      uses: [
        { ing: 'parsley', g: { 1: 7.5, 2: 15, 4: 30 }, cut: 'finely chopped' },
        { ing: 'lemon', g: { 1: 60, 2: 120, 4: 240 }, cut: 'in wedges', eaten: 0.35 },
      ],
      why: 'The sauce takes 2 minutes. Nothing should still need chopping by then.',
      wrong: [
        { sign: 'The parsley turns to paste', fix: 'It is wet. Blot it with a paper towel, then keep chopping.' },
        { sign: 'The Rice timer rings now', fix: 'Turn the center burner off, leave the lid on, and carry on here.' },
      ],
    },
    {
      id: 'mix', part: 'Shrimp', hands: 'on', min: 1,
      short: 'Pepper and sugar in the small bowl.',
      text: 'Mix the pepper and sugar in the small bowl. Put the jars away.\nNo salt yet: most peeled frozen shrimp is already salted.',
      tools: ['smallBowl', 'spoons'],
      uses: [{ ing: 'blackPepper', g: { 1: 0.4, 2: 0.8, 4: 1.6 } }, { ing: 'sugar', g: { 1: 0.7, 2: 1.4, 4: 2.8 } }],
      why: 'A pinch of sugar helps shrimp brown in the few minutes they have.',
      wrong: [
        { sign: 'The label lists only shrimp', fix: 'Then it is not salted. Add a small pinch of salt per person to the bowl.' },
      ],
    },
    {
      id: 'rice-rest-four', part: 'Rice', hands: 'on', min: 1, servings: [4],
      short: 'Rice timer: burner off, lid stays on.',
      text: 'Rice timer rings: turn the center burner off.\nLeave the lid on, without looking, until dinner is ready.',
      why: 'Ten minutes or more off the heat evens out the moisture. The rice stays hot.',
      wrong: [
        { sign: 'It has not rung yet', fix: 'Go on with the broccolini. Come back to the rice as soon as it rings.' },
        { sign: 'You can hear water bubbling', fix: 'Leave it on low for 2 more minutes, then turn it off.' },
      ],
    },
    {
      id: 'greens-cut', part: 'Broccolini', hands: 'on', min: { 1: 2, 2: 3, 4: 5 },
      short: 'Trim the ends. Split thick stems lengthwise.',
      text: 'Rinse the broccolini. Cut off the dry ends, about half an inch.\nCut any stem thicker than a pencil in half lengthwise.',
      tools: ['board', 'chefKnife'],
      uses: [{ ing: 'broccolini', g: { 1: 115, 2: 225, 4: 450 }, cut: 'trimmed, thick stems split' }],
      why: 'Thin stems and split stems soften at the same time.',
      wrong: [
        { sign: 'The Rice timer rings now', fix: 'Turn the center burner off, leave the lid on, and carry on here.' },
        { sign: 'The ends are woody and white inside', fix: 'Cut a little higher, where the inside looks moist and green.' },
      ],
    },

    // Green vegetable first, in the clean pan.
    {
      id: 'greens-in', part: 'Broccolini', hands: 'on', min: 2,
      short: { 1: 'Broccolini, oil, salt, 3 tbsp water. Front right, lid on, {timer:greens}.', 2: 'Broccolini, oil, salt, 4 tbsp water. Front right, lid on, {timer:greens}.', 4: 'Broccolini, oil, salt, 6 tbsp water. Front right, lid on, {timer:greens}.' },
      text: {
        1: 'Put the broccolini, oil, salt and 3 tablespoons of water in the deep skillet.\nSet it on the front right burner, lid on, for {timer:greens}.',
        2: 'Put the broccolini, oil, salt and 4 tablespoons of water in the deep skillet.\nSet it on the front right burner, lid on, for {timer:greens}.',
        4: 'Put the broccolini, oil, salt and 6 tablespoons of water in the deep skillet.\nSet it on the front right burner, lid on, for {timer:greens}.',
      },
      pan: 'skillet', tools: ['spoons'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'After a minute or two it bubbles, and the lid fogs up.',
      uses: [{ ing: 'oliveOil', g: { 1: 2.25, 2: 4.5, 4: 9 } }, { ing: 'kosherSalt', g: { 1: 0.7, 2: 1.4, 4: 2.8 } }],
      timers: [{ id: 'greens', name: 'Broccolini', min: { 1: 5, 2: 6, 4: 8 } }],
      why: 'Steam softens the stems first. Then the water leaves and the oil browns them.',
      wrong: [
        { sign: 'The water is gone and it hisses', fix: 'Add 2 tablespoons of water and put the lid back.' },
        { sign: 'The Rice timer rings now', fix: 'Turn the center burner off and leave the lid on the rice.' },
        { sign: 'The pan is piled high', fix: 'Fine while it steams. Turn the pile over once with tongs halfway.' },
      ],
    },
    {
      id: 'rice-rest', part: 'Rice', hands: 'off', min: { 1: 3, 2: 4, 4: 4 }, servings: [1, 2],
      short: 'Rice timer: center burner off, lid stays on.',
      text: 'Rice timer rings: turn the center burner off.\nLeave the lid on, without looking, until dinner is ready.',
      why: 'Ten minutes or more off the heat evens out the moisture. The rice stays hot.',
      wrong: [
        { sign: 'The Broccolini timer rings first', fix: 'Go to the next step. Turn the rice off as soon as its own timer rings.' },
        { sign: 'You can hear water bubbling', fix: 'Leave it on low for 2 more minutes, then turn it off.' },
      ],
    },
    {
      id: 'greens-brown', part: 'Broccolini', hands: 'on', min: { 1: 3, 2: 3, 4: 5 },
      short: 'Broccolini timer: lid off. Let the water go, brown the edges.',
      text: 'Broccolini timer rings: lift the lid away from you.\nLet the water bubble away, then leave the broccolini alone for 1 to 2 minutes to brown.',
      pan: 'skillet', tools: ['tongs'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'The bubbling turns into a sizzle. Stems are bright green with a few brown spots.',
      why: 'Nothing browns while there is water in the pan.',
      wrong: [
        { sign: 'The stems are still hard', fix: 'Add 2 tablespoons of water, lid on, 2 more minutes. Then let it dry again.' },
        { sign: 'It turns olive green', fix: 'It is past its best but still good. Take it out now.' },
      ],
    },
    {
      id: 'taste-greens', part: 'Broccolini', hands: 'on', min: 1, kind: 'taste',
      short: 'Burner off. Taste a stem. Broccolini to a plate, foil over.',
      text: 'Turn the burner off. Taste one stem: tender with a little bite, lightly salty.\nMove it all to a clean plate and cover it with foil.',
      tools: ['tongs', 'plate', 'foil'],
      why: 'Taste now, before any raw shrimp goes near this pan.',
      wrong: [
        { sign: 'Flat', fix: 'Sprinkle on a small pinch of salt while it is hot.' },
        { sign: 'A little bitter', fix: 'That is the vegetable. Lemon and butter will round it off.' },
      ],
    },

    // Raw shrimp.
    {
      id: 'shrimp-dry', part: 'Shrimp', hands: 'on', raw: true, min: { 1: 2, 2: 3, 4: 5 },
      short: 'Pat the shrimp very dry. Pepper and sugar on both sides.',
      text: 'Spread the shrimp on a plate lined with paper towels. Pat them very dry.\nSprinkle the pepper and sugar over both sides.',
      tools: ['plate', 'smallBowl'],
      uses: [{ ing: 'shrimp', g: { 1: 170, 2: 340, 4: 680 } }],
      why: 'Wet shrimp steam and turn pale. Dry ones brown.',
      wrong: [
        { sign: 'A dark line down the back', fix: 'It is harmless but can be gritty. Slide a knife tip under it, pull it out, and wash that knife.' },
        { sign: 'Shells or tails still on', fix: 'Pull the shell off from the leg side. Pinch the tail and pull, or leave it on as a handle.' },
        { sign: 'The towels are soaked', fix: 'Use fresh ones and press again, on both sides.' },
      ],
    },
    {
      id: 'wash', part: 'Shrimp', hands: 'on', min: 2, kind: 'wash',
      short: 'Trash towels. Wash bowl and knife. Wipe counter, faucet, phone. Hands last, 20 seconds.',
      text: 'Trash the used paper towels. Wash the small bowl, and the knife if you used it.\nWipe counter, faucet, handles and this phone. Hands last, 20 seconds.',
      tools: ['smallBowl', 'chefKnife'],
      why: 'Raw shrimp carries germs too. From here, only tongs touch it.',
      wrong: [
        { sign: 'The shrimp plate is still in use', fix: 'Leave it by the stove. It goes in the sink the moment it is empty, never back under cooked shrimp.' },
        { sign: 'Shrimp water dripped near the broccolini', fix: 'If it touched the food, throw that piece away. Wipe the counter with hot soapy water.' },
      ],
    },
    {
      id: 'shrimp-in', part: 'Shrimp', hands: 'on', min: 3,
      short: { 1: 'Oil, front right, 1 to 2 minutes. Shrimp in, flat, one layer.', 2: 'Oil, front right, 1 to 2 minutes. Shrimp in, flat, one layer.', 4: 'Half the oil, front right, 1 to 2 minutes. Half the shrimp in, flat, one layer.' },
      text: {
        1: 'Wipe the skillet dry. Add the oil and heat it on the front right burner for 1 to 2 minutes.\nLay the shrimp in flat with tongs, away from you, not touching.',
        2: 'Wipe the skillet dry. Add the oil and heat it on the front right burner for 1 to 2 minutes.\nLay the shrimp in flat with tongs, away from you, not touching.',
        4: 'Wipe the skillet dry. Heat half the oil on the front right burner for 1 to 2 minutes.\nLay in half the shrimp flat with tongs, away from you, not touching.',
      },
      pan: 'skillet', tools: ['tongs', 'spoons'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'The oil runs like water when you tilt the pan. Shrimp sizzle as they land.',
      uses: [{ ing: 'neutralOil', g: { 1: 4.5, 2: 9, 4: 18 } }],
      why: 'A full layer cools the pan. Space lets steam out so the shrimp brown.',
      wrong: [
        { sign: 'No sizzle', fix: 'Take that shrimp out and wait 30 seconds more. Cold oil makes them stick and stew.' },
        { sign: 'The oil smokes', fix: 'Too hot for this pan. Turn the burner off, wait a minute, then start again on a smaller flame.' },
        { sign: 'They do not all fit', fix: 'Cook the rest as a second batch. Two minutes more is better than boiled shrimp.' },
      ],
    },
    {
      id: 'shrimp-turn', part: 'Shrimp', hands: 'on', min: 2,
      short: 'Leave them 2 minutes. Turn when the edges are pink.',
      text: 'Do not move the shrimp for 2 minutes.\nWhen the edges are pink and the underside has gold spots, turn each one with tongs.',
      pan: 'skillet', tools: ['tongs'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'Pink creeps up the sides to about halfway. The top is still gray and glassy.',
      why: 'Most of the cooking happens on the first side, so that one gets the color.',
      wrong: [
        { sign: 'A puddle of water in the pan', fix: 'They were damp. Burner off, spoon the water into a cup, then light the burner again. They will be paler but still good.' },
        { sign: 'They stick', fix: 'Wait 20 seconds. They let go once they have browned.' },
      ],
    },
    {
      id: 'shrimp-check', part: 'Shrimp', hands: 'on', min: 2,
      short: 'About 1 minute more, until {temp:shellfish}. Then onto a clean plate.',
      text: 'Cook 1 minute more. Lift the biggest shrimp onto a saucer and cut it open.\nIt must be {temp:shellfish} all through. Then move them all to a clean plate, clean spoon.',
      pan: 'skillet', tools: ['slottedSpoon', 'plate', 'chefKnife'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'Curled into a loose C, pink outside, white and firm inside.',
      check: { temp: 'shellfish', probe: 'Look inside the thickest part of the biggest one. No gray or glassy meat should be left.' },
      why: 'A loose C is cooked. A tight O is overcooked and rubbery.',
      wrong: [
        { sign: 'Gray or see-through in the middle', fix: 'Put it back in the pan, give them all 30 more seconds, wash the knife and saucer, and cut another one.' },
        { sign: 'Some are done, some are not', fix: 'Take out the done ones first. Small ones finish sooner.' },
        { sign: 'All curled into tight rings', fix: 'Take them out right now. Do not cook them again in the sauce, only toss them.' },
      ],
    },
    {
      id: 'shrimp-second', part: 'Shrimp', hands: 'on', min: 6, servings: [4],
      short: 'Rest of the oil, rest of the shrimp. 2 minutes, turn, 1 minute. {temp:shellfish}. Clean spoon.',
      text: 'Add the rest of the oil, then the other half of the shrimp, with tongs.\nCook 2 minutes, turn, 1 minute. Cut one: {temp:shellfish} all through? Onto the same clean plate.',
      pan: 'skillet', tools: ['tongs', 'slottedSpoon', 'plate'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames reach about halfway to the pan, not touching it' },
      cue: 'The same as before: a loose C, pink outside, white inside.',
      check: { temp: 'shellfish', probe: 'Look inside the thickest part of the biggest one again.' },
      why: 'The pan is hotter now, so this batch may go faster.',
      wrong: [
        { sign: 'Brown bits are turning black', fix: 'Turn the flame down a little. Wipe out the black ones with a folded paper towel held in the tongs.' },
        { sign: 'The first batch is getting cold', fix: 'It warms up again in the sauce. Do not put it back in the pan yet.' },
      ],
    },

    // Sauce in the same pan, on a gentle flame.
    {
      id: 'garlic-cook', part: 'Sauce', hands: 'on', min: 2,
      short: 'Pan off the heat 30 seconds. Low flame. A third of the butter, garlic, chili flakes, 1 minute.',
      text: 'Lift the skillet off the burner for 30 seconds and turn the flame to low.\nPut it back. Stir a third of the butter, the garlic and chili flakes for 1 minute.',
      pan: 'skillet', tools: ['woodenSpoon'],
      heat: { on: 'burner', burner: 'front-right', level: 'low', flame: 'Small flames, far below the pan' },
      cue: 'It smells sweet and strong. The garlic is soft and barely gold, not brown.',
      uses: [
        { ing: 'butter', g: { 1: 21, 2: 42, 4: 80 } },
        { ing: 'chiliFlakes', g: { 1: 0.3, 2: 0.6, 4: 1.2 } },
      ],
      why: 'Garlic burns in seconds in a pan hot enough for shrimp.',
      wrong: [
        { sign: 'The raw shrimp plate or tongs are still out', fix: 'Put them in the sink now and wash your hands. Use only clean things from here.' },
        { sign: 'The garlic turns brown', fix: 'Go straight to the next step. The lemon and water stop it cooking.' },
        { sign: 'The garlic is black or smells bitter', fix: 'Wipe the pan out and start again with fresh garlic and butter. It cannot be hidden.' },
      ],
    },
    {
      id: 'sauce', part: 'Sauce', hands: 'on', min: 2,
      short: 'Half the lemon, water, 30 seconds of bubbling. Heat off. Swirl in the rest of the butter.',
      text: {
        1: 'Squeeze in 1 lemon wedge and add 2 tablespoons of water. Scrape the pan while it bubbles for 30 seconds.\nBurner off. Stir in the rest of the butter.',
        2: 'Squeeze in 2 lemon wedges and add 3 tablespoons of water. Scrape the pan while it bubbles for 30 seconds.\nBurner off. Stir in the rest of the butter.',
        4: 'Squeeze in 4 lemon wedges and add 5 tablespoons of water. Scrape the pan while it bubbles for 30 seconds.\nBurner off. Stir in the rest of the butter.',
      },
      pan: 'skillet', tools: ['woodenSpoon', 'spoons'],
      heat: { on: 'burner', burner: 'front-right', level: 'low', flame: 'Small flames, far below the pan, then off' },
      cue: 'The butter melts into a creamy, cloudy sauce, not clear yellow oil.',
      why: 'Butter stirred in off the heat stays creamy. Boiled, it splits into oil and water.',
      wrong: [
        { sign: 'It looks oily and split', fix: 'Add a tablespoon of water and stir hard, off the heat. It turns creamy again.' },
        { sign: 'It looks watery', fix: 'Put it back on the low flame for 30 seconds and keep stirring.' },
      ],
    },
    {
      id: 'taste', part: 'Sauce', hands: 'on', min: 1, kind: 'taste',
      short: 'Toss in shrimp and most of the parsley. Taste: buttery, garlicky, bright.',
      text: 'Toss the shrimp and most of the parsley in the sauce, burner off. Taste one shrimp.\nIt should be buttery and garlicky, with lemon at the end.',
      pan: 'skillet', tools: ['woodenSpoon'],
      why: 'The rice is mild, so the sauce should taste a little too strong alone.',
      wrong: [
        { sign: 'Flat', fix: 'Add a small pinch of salt, stir and taste again.' },
        { sign: 'Heavy', fix: 'Squeeze in a little more lemon.' },
        { sign: 'Harsh or sour', fix: 'Stir in a small piece of butter, or a pinch of sugar.' },
        { sign: 'Dull', fix: 'Add more parsley and a few more chili flakes.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: { 1: 2, 2: 3, 4: 4 }, kind: 'plate',
      short: 'Loosen the rice. Build the plate.',
      text: 'Take the lid off the rice and loosen it with a fork.\nBuild the plate, with all the sauce over the shrimp and rice.',
      tools: ['plate', 'spatula'],
      why: 'Lifting the grains apart lets the last steam out, so they do not clump.',
      wrong: [
        { sign: 'The rice is wet', fix: 'Leave the lid off for 2 minutes. The extra steam will leave.' },
        { sign: 'The rice is hard in the middle', fix: 'Add 2 tablespoons of water, lid on, lowest flame on the center burner for 4 minutes.' },
        { sign: 'The broccolini has gone cold', fix: 'Turn it once through the hot sauce in the skillet.' },
      ],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: 'Eat now. Leftover rice in the fridge within 1 hour, eat by {day:3}.',
      text: 'Sit down and eat while it is hot.\nLeftover rice goes in the fridge within 1 hour, spread out in a shallow box. Eat it by {day:3}.',
      tools: ['container'],
      why: 'Warm rice grows bacteria that reheating does not kill. Cooling it fast stops them.',
      wrong: [
        { sign: 'It needs something', fix: 'Squeeze the last lemon wedge over everything.' },
        { sign: 'Leftover shrimp', fix: 'Fridge within 2 hours, eat by {day:3}. Good cold with lemon. If you want it hot, heat it to {temp:leftovers}. It will be firmer.' },
        { sign: 'The rice sat out for over an hour', fix: 'Throw it away. It looks and smells fine, but it may not be safe.' },
      ],
    },
  ],
  cookedG: { 1: 490, 2: 980, 4: 1950 },
  swaps: [
    {
      out: 'broccolini', in: 'asparagus', ratio: 1, note: 'Softer and sweeter. Snap or cut off the woody ends, and check it 2 minutes early.',
      text: {
        'greens-cut': 'Rinse the asparagus. Cut off the pale, woody ends, about an inch and a half.\nLeave the spears whole.',
      },
    },
    { out: 'broccolini', in: 'broccoli', ratio: 1, note: 'Cut it into small florets with thin stems, so they soften in the same time.' },
    { out: 'butter', in: 'oliveOil', ratio: 0.6, lighter: true, note: 'Lighter and more like Spain than Italy. The sauce stays thin and shiny instead of creamy.' },
  ],
  plating: [
    'Rice left of center, in a low mound.',
    'Shrimp leaning against it, curls up.',
    'Broccolini alongside, all one way.',
    'Sauce over the shrimp and into the rice.',
    'Parsley on top, lemon at the edge.',
  ],
  sources: [
    { name: "America's Test Kitchen: Pan-Seared Shrimp with Garlic-Lemon Butter", url: 'https://www.americastestkitchen.com/recipes/1416-pan-seared-shrimp-with-garlic-lemon-butter' },
    { name: 'RecipeTin Eats: Garlic Prawns (Shrimp)', url: 'https://www.recipetineats.com/garlic-prawns-shrimp/' },
    { name: 'Jessica Gavin: Garlic Butter Shrimp', url: 'https://www.jessicagavin.com/garlic-butter-shrimp/' },
    { name: 'RecipeTin Eats: How to Cook Jasmine Rice', url: 'https://recipetineats.com/how-to-cook-jasmine-rice' },
    { name: 'FDA: Selecting and Serving Fresh and Frozen Seafood Safely', url: 'https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-fresh-and-frozen-seafood-safely' },
  ],
} satisfies Recipe;
