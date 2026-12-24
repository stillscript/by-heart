import type { Recipe } from '../types.ts';

export default {
  id: 'carbonara',
  name: 'Spaghetti Carbonara with Green Salad',
  line: 'Spaghetti in a glossy sauce of egg, cheese and crisp bacon, with a lemony arugula salad.',
  tag: 'F',
  level: 3,
  skills: ['Warming eggs without scrambling them', 'Using pasta water in a sauce', 'Crisping bacon from cold'],
  tested: false,
  methods: ['stove'],
  scaleNote: {
    stove: {
      1: 'One egg and one thick slice of bacon. Carbonara does not reheat well, so cook only what you will eat. Buy pasteurized eggs if you can, because this sauce stays soft.',
      2: 'Two eggs and two thick slices of bacon. Cook only what you will eat tonight. Buy pasteurized eggs if you can, because this sauce stays soft.',
      4: 'Four eggs and four thick slices of bacon. Use your biggest bowl and have warm plates ready. Buy pasteurized eggs if you can, because this sauce stays soft.',
    },
  },
  steps: [
    {
      id: 'water', part: 'Pasta', hands: 'on', min: 2,
      short: { 1: 'Buy pasteurized eggs if you can. 6 cups water, front right, high. {timer:water}.', 2: 'Buy pasteurized eggs if you can. 8 cups water, front right, high. {timer:water}.', 4: 'Buy pasteurized eggs if you can. 14 cups water, front right, high. {timer:water}.' },
      text: {
        1: 'Put 6 cups of water in the aluminum pot. Set it on the front right burner on high.\nIt boils in about {timer:water}. Do the next steps while it heats.',
        2: 'Put 8 cups of water in the aluminum pot. Set it on the front right burner on high.\nIt boils in about {timer:water}. Do the next steps while it heats.',
        4: 'Put 14 cups of water in the aluminum pot. Set it on the front right burner on high.\nIt boils in about {timer:water}. Do the next steps while it heats.',
      },
      heat: { on: 'burner', burner: 'front-right', level: 'high', flame: 'Tall blue flames that reach the edge of the pot but do not climb the sides' },
      pan: 'aluminumPot',
      cue: 'Boiling means big bubbles that keep breaking the top, even when you stir.',
      timers: [{ id: 'water', name: 'Water', min: { 1: 9, 2: 11, 4: 17 } }],
      why: 'Less water than usual leaves more starch in it, and starch holds the sauce together.',
      wrong: [
        { sign: 'The Water timer rings before you are ready', fix: 'Turn the flame down until it bubbles gently, and finish what you are doing. If it gets low, add a cup of water.' },
        { sign: 'The pot is not big enough', fix: 'Fill it no more than two thirds, so it does not boil over.' },
      ],
    },
    {
      id: 'cheese', part: 'Sauce', hands: 'on', min: { 1: 3, 2: 5, 4: 8 },
      short: 'Grate both cheeses very finely into the big bowl, keep a pinch back. Add the pepper.',
      text: 'Grate the Pecorino and Parmesan on the fine grater, into the large bowl. Keep a big pinch back for the plates.\nStir in the pepper.',
      tools: ['zester', 'bowl', 'scale'],
      uses: [
        { ing: 'pecorino', g: { 1: 15, 2: 30, 4: 60 }, cut: 'very finely grated' },
        { ing: 'parmesan', g: { 1: 10, 2: 20, 4: 40 }, cut: 'very finely grated' },
        { ing: 'blackPepper', g: { 1: 0.575, 2: 1.15, 4: 2.3 } },
      ],
      why: 'Fluffy, fine cheese melts smoothly. Coarse shreds and bagged cheese clump.',
      wrong: [
        { sign: 'You only have cheese that is already grated', fix: 'Bagged shreds are coated so they do not stick, and they will not melt smoothly. Buy a small wedge.' },
        { sign: 'The wedge gets too small to hold', fix: 'Stop before your fingers reach the teeth. Chop the last bit finely with the knife.' },
      ],
    },
    {
      id: 'dressing', part: 'Salad', hands: 'on', min: { 1: 2, 2: 3, 4: 4 },
      short: 'Rinse and dry the arugula. Mix lemon juice, oil and salt in the small bowl.',
      text: 'Rinse the arugula and pat it very dry.\nCut the lemon and squeeze the juice into the small bowl. Mix in the oil and salt with a fork.',
      tools: ['smallBowl', 'board', 'chefKnife'],
      uses: [
        { ing: 'arugula', g: { 1: 40, 2: 80, 4: 160 } },
        { ing: 'lemon', g: { 1: 30, 2: 60, 4: 120 }, cut: 'juiced', eaten: 0.35 },
        { ing: 'oliveOil', g: { 1: 6.75, 2: 13.5, 4: 27 } },
        { ing: 'kosherSalt', g: { 1: 0.35, 2: 0.7, 4: 1.4 } },
      ],
      why: 'Water on the leaves makes the dressing slide off.',
      wrong: [
        { sign: 'The leaves are still wet', fix: 'Spread them on a clean towel and roll it up gently.' },
        { sign: 'Seeds in the dressing', fix: 'Lift them out with a spoon.' },
      ],
    },
    {
      id: 'taste-dressing', part: 'Salad', hands: 'on', min: 1, kind: 'taste',
      short: 'Dip a leaf and taste: sharp, a little too lemony. Leaves on the plates, no dressing yet.',
      text: 'Dip a leaf in the dressing and taste. It should be sharp, a little too lemony.\nPut the leaves on the plates with no dressing yet, and set them away from the board.',
      tools: ['plate'],
      why: 'The pasta is rich and salty. The salad has to cut through it.',
      wrong: [
        { sign: 'Flat', fix: 'Add a pinch of salt and mix again.' },
        { sign: 'Too harsh', fix: 'Stir in a small spoon of oil, or a pinch of sugar.' },
        { sign: 'Heavy or oily', fix: 'Squeeze in a little more lemon.' },
      ],
    },

    // Raw bacon and raw egg come last, then one wash.
    {
      id: 'bacon-cut', part: 'Bacon', hands: 'on', raw: true, min: { 1: 1, 2: 2, 4: 3 },
      short: 'Bacon in ½ inch strips, into the cold deep skillet.',
      text: 'Cut the bacon across into strips about ½ inch wide. Spread them in the deep skillet while it is cold.',
      pan: 'skillet', tools: ['board', 'chefKnife'],
      uses: [{ ing: 'bacon', g: { 1: 35, 2: 70, 4: 140 }, cut: '½ inch strips' }],
      why: 'Bacon starts in a cold pan so the fat melts out before the meat burns.',
      wrong: [
        { sign: 'You have pancetta instead', fix: 'Use the same weight, in ½ inch cubes. It is not smoked, so the sauce tastes cleaner and closer to Rome.' },
        { sign: 'The slices are slippery to cut', fix: 'Stack them and put them in the freezer for 5 minutes. Firm bacon cuts cleanly.' },
      ],
    },
    {
      id: 'eggs', part: 'Sauce', hands: 'on', min: { 1: 2, 2: 2, 4: 3 },
      short: 'Hands washed. Eggs into the cheese. Whisk to a thick paste.',
      text: 'Use pasteurized eggs if you can. Wash your hands, then crack them one at a time into a mug and tip into the cheese.\nWhisk to a thick paste.',
      tools: ['bowl', 'whisk'],
      uses: [{ ing: 'egg', g: { 1: 50, 2: 100, 4: 200 } }],
      why: 'This sauce stays soft, so pasteurized eggs, sold in the shell, are the safer choice.',
      wrong: [
        { sign: 'A piece of shell falls in', fix: 'Scoop it out with a bigger piece of shell. It cuts through the egg white better than a spoon.' },
        { sign: 'The store has no pasteurized eggs', fix: 'Regular eggs taste the same but carry more risk here. Do not serve them this way to anyone pregnant, very young, older or often ill.' },
        { sign: 'It is lumpy', fix: 'That is only cheese. It melts when the hot water goes in.' },
      ],
    },
    {
      id: 'wash', part: 'Sauce', hands: 'on', min: 2, kind: 'wash',
      short: 'Wash board, knife, mug. Wipe counter, faucet, handles, phone. Hands last, 20 seconds.',
      text: 'Wash the board, knife and mug in hot soapy water.\nWipe the counter, faucet, handles and phone. Wash your hands last, for 20 seconds.',
      tools: ['board', 'chefKnife'],
      why: 'Raw bacon and raw egg both leave germs on whatever they touch.',
      wrong: [
        { sign: 'You touched the stove knobs with raw hands', fix: 'Turn nothing on yet. Wipe the knobs with hot soapy water first, then wash your hands again.' },
        { sign: 'Egg dripped near the salad', fix: 'Throw away any leaves it touched and wipe the spot with hot soapy water.' },
      ],
    },

    // Two burners from here. The bacon finishes first and waits off the heat.
    {
      id: 'bacon-on', part: 'Bacon', hands: 'on', min: 1,
      short: 'Front left, medium. Bacon {timer:bacon}, stir now and then.',
      text: 'Set the skillet on the front left burner on medium.\nCook the bacon for {timer:bacon}. Stir it whenever you walk past.',
      heat: { on: 'burner', burner: 'front-left', level: 'medium', flame: 'Flames about halfway out to the edge of the pan' },
      pan: 'skillet', tools: ['woodenSpoon'],
      cue: 'After 2 to 3 minutes it sizzles gently and clear fat pools around it.',
      timers: [{ id: 'bacon', name: 'Bacon', min: { 1: 7, 2: 8, 4: 10 } }],
      why: 'The melted fat is half of the sauce, so all of it stays in the pan.',
      wrong: [
        { sign: 'It browns before any fat melts', fix: 'The flame is too high. Turn it down to medium-low and stir.' },
        { sign: 'Fat spits at you', fix: 'Stand back and turn the flame down a little.' },
        { sign: 'The fat catches fire', fix: 'Burner off, put the lid on and leave it on. Never use water.' },
      ],
    },
    {
      id: 'pasta-in', part: 'Pasta', hands: 'on', min: 2,
      short: 'Water timer and a full boil: salt, spaghetti, stir. {timer:pasta}.',
      text: 'Water timer rings: once it boils hard, add the salt and the spaghetti.\nPush it under as it bends and stir for a minute. Cook for {timer:pasta}.',
      heat: { on: 'burner', burner: 'front-right', level: 'high', flame: 'Tall blue flames that reach the edge of the pot but do not climb the sides' },
      pan: 'aluminumPot', tools: ['tongs'],
      cue: 'The water comes back to a full boil and turns cloudy after a few minutes.',
      uses: [
        { ing: 'kosherSalt', g: { 1: 5.6, 2: 8.4, 4: 14 }, eaten: 0.05 },
        { ing: 'spaghetti', g: { 1: 85, 2: 170, 4: 340 } },
      ],
      timers: [{ id: 'pasta', name: 'Pasta', min: 8 }],
      why: 'Less salt than for other pasta. Bacon and cheese bring plenty, and this water joins the sauce.',
      wrong: [
        { sign: 'The strands stick together', fix: 'Stir hard for the first minute. Never add oil to the water, because it makes sauce slide off.' },
        { sign: 'Your packet says something other than 10 minutes', fix: 'Set the timer to 2 minutes less than the packet says.' },
        { sign: 'It foams up', fix: 'Turn the flame down until the foam drops.' },
      ],
    },
    {
      id: 'bacon-off', part: 'Bacon', hands: 'on', min: { 1: 5, 2: 5, 4: 7 },
      short: 'Bacon timer: browned, crisp edges. Burner off, leave it in its fat.',
      text: 'Put a clean mug, the tongs and the bowl of egg by the stove. Stir the pasta once.\nBacon timer rings: when it is browned, turn that burner off. Keep all the fat.',
      heat: { on: 'burner', burner: 'front-left', level: 'medium', flame: 'Flames about halfway out to the edge of the pan' },
      pan: 'skillet', tools: ['woodenSpoon', 'tongs'],
      cue: 'Brown and crisp at the edges, still a little chewy in the middle, and no part is soft or see-through.',
      why: 'The pan has to cool a little. A very hot pan would scramble the egg later.',
      wrong: [
        { sign: 'Still soft and pale', fix: 'Give it 2 to 3 more minutes and stir often.' },
        { sign: 'Very dark and smells burnt', fix: 'Lift the bacon out and taste a cooled piece. If it is bitter, throw it and the fat away and use 1 tablespoon of olive oil for each person.' },
        { sign: 'The Pasta timer rings first', fix: 'Turn both burners off and go on to the next step. Pasta can wait 1 minute in the water.' },
      ],
    },
    {
      id: 'taste-pasta', part: 'Pasta', hands: 'on', min: 1, kind: 'taste',
      short: 'Pasta timer: bite a strand, a little too firm. Dip out a mug of water. Burner off.',
      text: 'Pasta timer rings: rinse one strand cool and bite it. It should be a little too firm.\nDip out a mugful of the water. Turn the burner off, and leave the pasta in the pot.',
      pan: 'aluminumPot', tools: ['tongs', 'ladle'],
      why: 'It keeps softening while you warm the egg, and again in the sauce.',
      wrong: [
        { sign: 'It crunches or has a white, chalky middle', fix: 'Boil it 1 to 2 more minutes, then taste again.' },
        { sign: 'It is already soft', fix: 'Dip out the water, then lift the pasta into the bacon pan right away so it stops cooking.' },
        { sign: 'It tastes flat', fix: 'That is fine at this point. The bacon and cheese are very salty.' },
      ],
    },
    {
      id: 'temper', part: 'Sauce', hands: 'on', min: 1,
      short: { 1: 'Whisk 2 tablespoons hot pasta water into the egg, a drizzle at a time.', 2: 'Whisk ¼ cup hot pasta water into the egg, a drizzle at a time.', 4: 'Whisk ½ cup hot pasta water into the egg, a drizzle at a time.' },
      text: {
        1: 'Keep the bowl on the counter, away from the stove.\nWhisk the egg fast while you drizzle in 2 tablespoons of the hot pasta water, a little at a time.',
        2: 'Keep the bowl on the counter, away from the stove.\nWhisk the egg fast while you drizzle in ¼ cup of the hot pasta water, a little at a time.',
        4: 'Keep the bowl on the counter, away from the stove.\nWhisk the egg fast while you drizzle in ½ cup of the hot pasta water, a little at a time.',
      },
      tools: ['bowl', 'whisk', 'spoons'],
      why: 'Called tempering. Warming egg slowly lets it thicken. A sudden shock of heat scrambles it.',
      wrong: [
        { sign: 'The bowl slides around', fix: 'Put a damp, folded towel under it.' },
        { sign: 'Small white threads appear', fix: 'You poured too fast. Stop, whisk hard for 10 seconds, then go on more slowly. A few threads disappear in the pasta.' },
      ],
    },
    {
      id: 'coat', part: 'Pasta', hands: 'on', min: { 1: 1, 2: 1, 4: 2 },
      short: 'Pasta into the bacon pan, burner off. Turn until every strand shines, 30 seconds.',
      text: 'Both burners off. Lift the dripping pasta into the bacon pan with tongs.\nTurn it over for 30 seconds until every strand shines. Keep the pot of hot water.',
      pan: 'skillet', tools: ['tongs', 'woodenSpoon'],
      why: 'Bacon fat coats the pasta, and the wait takes the fierce heat off it.',
      wrong: [
        { sign: 'It spits when the wet pasta goes in', fix: 'The pan is still very hot. Wait 1 minute, then lift in the rest.' },
        { sign: 'The tongs scrape the pan', fix: 'Lift with the tongs, but turn the pasta with a wooden spoon so the coating stays whole.' },
      ],
    },
    {
      id: 'combine', part: 'Sauce', hands: 'on', min: 2,
      short: 'Into the egg bowl. Stir fast 1 to 2 minutes, loosen with water. Safe mark for eggs: {temp:eggs}. This stays soft.',
      text: 'Tip the pasta, bacon and fat into the egg bowl. Stir fast for 1 to 2 minutes, until glossy.\nThe safe mark for eggs is "{temp:eggs}". This soft sauce does not reach it.',
      tools: ['bowl', 'tongs', 'spoons'],
      check: { temp: 'eggs', probe: 'Look, do not probe. A soft sauce never meets the safe mark, which is why pasteurized eggs are the safer choice.' },
      cue: 'The sauce turns from thin and yellow to thick and glossy, and clings to the strands instead of pooling.',
      why: 'Only the heat of the pasta cooks the egg. Constant stirring keeps any spot from setting.',
      wrong: [
        { sign: 'Thin and soupy', fix: 'Metal or heatproof glass bowl: rest it on the pasta pot over low heat, hold it with mitts, and stir until it thickens. Plastic bowl: tip it all into the skillet on low and stir.' },
        { sign: 'Thick, sticky or dry', fix: 'Stir in hot pasta water, 1 tablespoon at a time, until it flows again.' },
        { sign: 'It turns grainy, like scrambled egg', fix: 'Take it off any heat. Stir in 2 tablespoons of hot pasta water, hard and fast. It will not be silky, but it is good to eat.' },
        { sign: 'You want eggs cooked to the safe mark', fix: 'Tip it all back in the skillet on low and stir until the egg is set. It turns into bits of egg, and still tastes good.' },
      ],
    },
    {
      id: 'taste', part: 'Plate', hands: 'on', min: 1, kind: 'taste',
      short: 'Sauce thick and glossy? Taste a strand: salty, peppery, rich.',
      text: 'Once the sauce is thick and glossy, not before, taste one strand.\nIt should be salty, peppery and rich, with a sauce that coats your lips.',
      tools: ['tongs'],
      why: 'It thickens as it cools, so it should look slightly loose now.',
      wrong: [
        { sign: 'Flat', fix: 'Stir in a little more cheese before you reach for the salt.' },
        { sign: 'Heavy', fix: 'Add a few drops of lemon to the bowl, and more to the salad.' },
        { sign: 'Too salty', fix: 'Stir in a spoonful of hot tap water. The salad and its lemon help too.' },
        { sign: 'Dull', fix: 'Add more black pepper.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: { 1: 1, 2: 2, 4: 3 }, kind: 'plate',
      short: 'Pasta now, cheese and pepper on top. Dressing on the leaves last.',
      text: 'Twist the pasta onto the plates right away, with the last cheese and some pepper on top.\nStir the dressing and spoon it over the leaves.',
      tools: ['plate', 'tongs'],
      why: 'Lemon wilts arugula in minutes, so it goes on last.',
      wrong: [
        { sign: 'The sauce stiffens on the plate', fix: 'Stir in a spoonful of hot pasta water. Next time, warm the plates with hot tap water first and dry them.' },
        { sign: 'The salad runs into the pasta', fix: 'Put the salad in its own small bowl.' },
      ],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: 'Eat right away. Best not kept. Leftovers in the fridge within 2 hours.',
      text: 'Eat right away. A forkful of salad between bites keeps the pasta from feeling heavy.\nThis dish is best not kept. Any leftovers go in the fridge within 2 hours.',
      wrong: [
        { sign: 'You have leftovers', fix: 'Eat them the next day, heated to {temp:leftovers} all the way through. The sauce will scramble, but it is still good.' },
        { sign: 'It sat out over 2 hours', fix: 'Throw it away. Soft egg is a place where germs grow fast.' },
      ],
    },
  ],
  cookedG: { 1: 360, 2: 720, 4: 1440 },
  swaps: [
    {
      out: 'pecorino', in: 'parmesan', ratio: 1, note: 'All Parmesan is milder and a little sweeter. Taste at the end, because it is slightly less salty.',
      text: { cheese: 'Grate all the Parmesan on the fine grater, into the large bowl. Keep a big pinch back for the plates.\nStir in the pepper.' },
    },
  ],
  plating: [
    'Pasta in a tall twist, right of center.',
    'Bacon pieces pulled up to the top.',
    'Cheese and black pepper over it.',
    'Arugula in a loose pile beside it, dressed last.',
  ],
  // Research note: these sites could not be opened when this was written. Search excerpts of these pages were compared instead. Read them in full before marking this tested.
  sources: [
    { name: "America's Test Kitchen: Foolproof Spaghetti Carbonara", url: 'https://www.americastestkitchen.com/recipes/7325-foolproof-spaghetti-carbonara' },
    { name: 'RecipeTin Eats: Carbonara', url: 'https://www.recipetineats.com/carbonara/' },
    { name: "The Kitchn: I Tried Serious Eats' Spaghetti Carbonara Recipe", url: 'https://www.thekitchn.com/recipe-showdown-pasta-carbonara-23312153' },
    { name: 'FDA: What You Need to Know About Egg Safety', url: 'https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-egg-safety' },
    { name: 'USDA FSIS: Shell Eggs from Farm to Table', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/eggs/shell-eggs-farm-table' },
  ],
} satisfies Recipe;
