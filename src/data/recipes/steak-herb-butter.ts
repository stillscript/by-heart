import type { Recipe, Step } from '../types.ts';

/** The first potato cook, the shake and the wait are the same everywhere. Only what sits in the drawers changes. */
const potatoStart = {
  part: 'Potatoes', hands: 'on', min: 2, pan: 'fryer', tools: ['mitts', 'trivet'],
  cue: 'You hear a steady sizzle within a few minutes.',
  timers: [{ id: 'potatoes', name: 'Potatoes', min: { 1: 16, 2: 19, 4: 22 } }, { id: 'potatoShake', name: 'Potato shake', min: { 1: 8, 2: 10, 4: 11 } }],
  why: 'They cook through now and turn crisp in a second round while the steak rests.',
  wrong: [
    { sign: 'Potatoes are piled up', fix: 'Shake them level. One layer with a few overlaps is fine.' },
    { sign: 'It will not start', fix: 'Push the drawer in until it clicks. Most air fryers stay off if a drawer is slightly open.' },
  ],
} satisfies Partial<Step>;
const potatoShake = {
  part: 'Potatoes', hands: 'off', min: 2, pan: 'fryer', tools: ['mitts', 'trivet'],
  short: 'Potato shake timer: shake the potatoes.',
  text: { 1: 'Potato shake timer rings: pull out the right drawer, shake it hard, and slide it back.', 2: 'Potato shake timer rings: pull out the right drawer, shake it hard, and slide it back.', 4: 'Potato shake timer rings: pull out both drawers, shake them hard, and slide them back.' },
  cue: 'Pieces move freely and a few edges are turning gold.',
  why: 'Shaking turns fresh sides toward the hot air.',
  wrong: [
    { sign: 'Potatoes stick to the drawer', fix: 'Give them 2 more minutes, then nudge them loose with tongs. They let go once a crust forms.' },
    { sign: 'The timer has not rung yet', fix: 'Go on to the next step, and come back to this one when it rings.' },
  ],
} satisfies Partial<Step>;
const potatoOut = {
  part: 'Potatoes', hands: 'off', min: 6, pan: 'fryer', tools: ['mitts', 'trivet', 'plate'],
  short: 'Potatoes timer: tip them onto a plate, uncovered.',
  text: {
    1: 'Clear up and set the table.\nPotatoes timer rings: tip them onto a big plate, uncovered. Turn that drawer off.',
    2: 'Clear up and set the table.\nPotatoes timer rings: tip them onto a big plate, uncovered. Turn that drawer off.',
    4: 'Clear up and set the table.\nPotatoes timer rings: tip them onto two big plates, uncovered. Turn both drawers off.',
  },
  cue: 'Light gold, and a knife tip slides into the biggest piece with no crunch.',
  why: 'Spread out, they lose steam. They go back in to crisp later.',
  wrong: [
    { sign: 'Still hard in the middle', fix: 'Cook 4 more minutes and test again. They will not soften on the plate.' },
    { sign: 'Already deep brown', fix: 'Take them out now. In the last round, add them for only the final 3 minutes.' },
    { sign: 'The Steak timer rings first', fix: 'See to the steak first. The potatoes can take a few extra minutes.' },
  ],
} satisfies Partial<Step>;
const steakWash = {
  part: 'Steak', hands: 'on', min: 2, kind: 'wash', tools: ['plate', 'tongs'],
  short: 'Wash the raw steak plate and the tongs. Hands last, 20 seconds.',
  text: 'Wash the plate and tongs that touched the raw steak in hot soapy water.\nWipe the drawer handle.\nHands last, 20 seconds.',
  why: 'These tongs will lift the cooked steak, so they start clean.',
  wrong: [{ sign: 'You have a second pair of tongs', fix: 'Keep the clean pair for cooked food and wash the raw pair later.' }],
} satisfies Partial<Step>;
const steakLoad = {
  part: 'Steak', hands: 'on', min: 1, method: 'fryer', pan: 'fryer', tools: ['tongs', 'mitts', 'trivet'],
  cue: 'The fan is running. It stays quiet, with little or no sizzle at this low heat.',
  timers: [{ id: 'steakFryer', name: 'Steak', min: { 1: 16, 2: 18, 4: 18 } }],
  why: 'Low heat cooks the middle evenly and dries the outside, which helps it brown later.',
  wrong: [
    { sign: 'The steak touches the drawer walls', fix: 'Turn it corner to corner. Air should reach most of the edge.' },
    { sign: 'It wants both drawers set the same', fix: 'Turn off any setting that matches or syncs the two drawers.' },
    { sign: 'The lowest setting is higher than shown', fix: 'Use the lowest you have and start checking 5 minutes sooner.' },
  ],
} satisfies Partial<Step>;

export default {
  id: 'steak-herb-butter',
  name: 'Reverse-Seared Steak with Herb Butter',
  line: 'Rosy, evenly cooked ribeye, lemony herb butter, crisp potatoes and asparagus.',
  tag: 'F',
  level: 3,
  skills: ['Cooking steak low, then hot', 'Pulling meat before it is done', 'Slicing across the grain'],
  tested: false,
  methods: ['sear', 'fryer'],
  scaleNote: {
    sear: {
      1: 'Half of one thick steak. Buy one of about 450 g, cut it in two, and freeze the other half raw.',
      2: 'One thick steak of about 450 g, sliced and shared.',
      4: 'Two thick steaks. Both fit in the oven, then they go in the hot pan one at a time.',
    },
    fryer: {
      1: 'Half of one thick steak, and freeze the other half raw. The crust is thinner and paler than from cast iron, but the middle is just as even.',
      2: 'One thick steak, shared. The crust is thinner and paler than from cast iron, but the middle is just as even.',
      4: 'Two thick steaks, one in each drawer, after the potatoes. The crust is thinner and paler than from cast iron.',
    },
  },
  steps: [
    // Oven first, so it heats during the prep.
    {
      id: 'empty', part: 'Oven', hands: 'on', min: 4, method: 'sear', kind: 'empty-oven',
      short: 'Empty the oven. Check the sheet fits.',
      text: 'Empty the oven completely, and the drawer underneath. Slide the baking sheet in to check it fits, then take it out.',
      tools: ['sheet'],
      why: 'Forgotten pans smoke or warp. Fit and racks are only safe to sort out while it is cold.',
      wrong: [
        { sign: 'The sheet does not fit', fix: 'Stop here and use the air fryer version. The door must close fully.' },
        { sign: 'Nowhere to put the pots', fix: 'Stack them on the table or floor, away from the stove. They go back once the oven is cold.' },
      ],
    },
    {
      id: 'preheat', part: 'Oven', hands: 'on', min: 2, method: 'sear', kind: 'preheat',
      short: 'Rack in the middle. Heat the oven for {timer:oven}.',
      text: 'Put one rack in the middle. Set the oven as shown and let it heat for {timer:oven} while you prep.',
      heat: { on: 'oven', setF: 250 },
      cue: 'The preheat light goes off or it beeps, and you feel gentle heat when you crack the door.',
      timers: [{ id: 'oven', name: 'Oven', min: 15 }],
      why: 'This low heat is on purpose. It warms the steak slowly, so the middle cooks evenly.',
      wrong: [
        { sign: 'You smell gas and it is not lighting', fix: 'Turn the knob off and touch no switches or flames. If the smell is strong or stays, leave and call the gas company from outside.' },
        { sign: 'It smokes while heating', fix: 'Turn it off and let it cool. Look again for a forgotten pan or spilled grease.' },
      ],
    },

    // Steak is salted first, so the salt has time to work.
    {
      id: 'measure', part: 'Butter', hands: 'on', min: 2,
      short: 'Cube the butter so it softens. Measure the steak salt onto a saucer.',
      text: 'Cut the butter into small cubes and leave it in the small bowl to soften.\nMeasure the steak salt onto a saucer. Put the salt away.',
      tools: ['smallBowl', 'spoons', 'board', 'chefKnife', 'scale'],
      uses: [
        { ing: 'butter', g: { 1: 14, 2: 28, 4: 56 }, cut: 'in small cubes, softened' },
        { ing: 'kosherSalt', g: { 1: 1.4, 2: 2.8, 4: 5.6 } },
      ],
      why: 'Hands that touched raw steak should never touch the salt box.',
      wrong: [
        { sign: 'You salted the steak last night', fix: 'Skip the salt here. Do not salt it twice.' },
        { sign: 'The kitchen is cold', fix: 'Stand the bowl near the stove, not on it. Soft enough to dent with a finger is right.' },
      ],
    },
    {
      id: 'halve', part: 'Steak', hands: 'on', raw: true, min: 2, servings: [1],
      short: 'Cut the steak into two short, thick halves. Wrap one for the freezer.',
      text: 'Cut the steak across the middle into two short pieces, each still as thick as before.\nWrap one half tightly in foil for the freezer.',
      tools: ['board', 'chefKnife', 'foil'],
      why: 'Half a thick steak browns well and stays rosy. A whole thin one overcooks before it browns.',
      wrong: [
        { sign: 'You bought a small thick steak', fix: 'Skip this step. About 225 g and 1½ inches thick is right for one.' },
        { sign: 'It was frozen before you bought it', fix: 'If it thawed in the fridge, it can go back in the freezer raw. It will be a little less juicy.' },
        { sign: 'Your hands are messy', fix: 'Leave the wrapped half by the sink. It goes in the freezer when you wash up.' },
      ],
    },
    {
      id: 'salt-sheet', part: 'Steak', hands: 'on', raw: true, min: { 1: 2, 2: 2, 4: 3 }, method: 'sear',
      short: 'Pat dry. Salt every side. Onto the sheet, on a rack if you have one.',
      text: {
        1: 'Pat the steak half very dry. Press the salt onto every side and the edges.\nSet it on a rack in the sheet, or straight on the sheet.',
        2: 'Pat the steak very dry. Press the salt onto every side and the edges.\nSet it on a rack in the sheet, or straight on the sheet.',
        4: 'Pat both steaks very dry. Press the salt onto every side and the edges.\nSet them on a rack in the sheet, or straight on it, with space between.',
      },
      tools: ['sheet', 'rack'],
      uses: [{ ing: 'ribeye', g: { 1: 225, 2: 450, 4: 900 }, cut: 'about 1½ inches thick' }],
      why: 'Even better the night before, uncovered on the lowest fridge shelf. Salt sinks in and the outside dries.',
      wrong: [
        { sign: 'It gets wet on top after a few minutes', fix: 'That is the salt drawing out juice. Leave it. The slow oven dries it.' },
        { sign: 'The steak is thinner than 1 inch', fix: 'Skip the slow oven. It will cook through in the pan alone, about 2 minutes a side, then check it.' },
        { sign: 'It smells sour or feels slimy', fix: 'Throw it away. Washing or cooking will not make it safe.' },
      ],
    },
    {
      id: 'salt-plate', part: 'Steak', hands: 'on', raw: true, min: { 1: 2, 2: 2, 4: 3 }, method: 'fryer',
      short: 'Pat dry. Salt every side. Onto a plate by itself.',
      text: {
        1: 'Pat the steak half very dry. Press the salt onto every side and the edges.\nSet it on a plate, away from all other food.',
        2: 'Pat the steak very dry. Press the salt onto every side and the edges.\nSet it on a plate, away from all other food.',
        4: 'Pat both steaks very dry. Press the salt onto every side and the edges.\nSet them on a plate, away from all other food.',
      },
      tools: ['plate'],
      uses: [{ ing: 'ribeye', g: { 1: 225, 2: 450, 4: 900 }, cut: 'about 1½ inches thick' }],
      why: 'Even better the night before, uncovered on the lowest fridge shelf. Salt sinks in and the outside dries.',
      wrong: [
        { sign: 'It gets wet on top after a few minutes', fix: 'That is the salt drawing out juice. Blot it dry before it goes in the drawer.' },
        { sign: 'The steak is thinner than 1 inch', fix: 'It cooks much faster. Start checking after 8 minutes.' },
        { sign: 'It smells sour or feels slimy', fix: 'Throw it away. Washing or cooking will not make it safe.' },
      ],
    },
    {
      id: 'wash', part: 'Steak', hands: 'on', min: 3, kind: 'wash',
      short: 'Wash board, knife, saucer. Wipe counter, faucet, handles, phone. Hands last, 20 seconds.',
      text: {
        1: 'Wash board, knife and saucer in hot soapy water. Wipe counter, faucet, handles, phone.\nHands last, 20 seconds. Then label and freeze the wrapped half.',
        2: 'Trash the wrapper and towels. Wash board, knife and saucer in hot soapy water.\nWipe counter, faucet, handles, phone. Hands last, 20 seconds.',
        4: 'Trash the wrapper and towels. Wash board, knife and saucer in hot soapy water.\nWipe counter, faucet, handles, phone. Hands last, 20 seconds.',
      },
      tools: ['board', 'chefKnife'],
      why: 'The vegetables go on this board next. Hands go last because they touch everything else.',
      wrong: [
        { sign: 'You need to stop for a while', fix: 'Put the steak on the lowest fridge shelf, on its sheet or plate. Take it out again when you carry on.' },
        { sign: 'You touched a raw steak spot after washing', fix: 'Wipe the spot with hot soapy water, then wash your hands again for 20 seconds.' },
        { sign: 'The dish towel touched raw meat', fix: 'Put it in the laundry and take a clean one.' },
      ],
    },
    {
      id: 'cut', part: 'Potatoes', hands: 'on', min: { 1: 4, 2: 5, 4: 9 },
      short: 'Quarter the potatoes. Dry, then oil and salt them.',
      text: 'Scrub the potatoes and dry them well. Cut into quarters, about 1 inch thick.\nToss with the oil and salt in the large bowl.',
      tools: ['board', 'chefKnife', 'bowl', 'spoons', 'scale'],
      uses: [
        { ing: 'yukonGold', g: { 1: 180, 2: 360, 4: 720 }, cut: 'quartered, skin on' },
        { ing: 'oliveOil', g: { 1: 4.5, 2: 9, 4: 18 } },
        { ing: 'kosherSalt', g: { 1: 1.4, 2: 2.8, 4: 5.6 } },
      ],
      why: 'Even pieces finish together. Dry ones brown, wet ones steam.',
      wrong: [
        { sign: 'The potato rolls under the knife', fix: 'Cut it in half first, then lay the flat side down for the next cut.' },
        { sign: 'Dry white patches on some pieces', fix: 'Toss again so they pick up the oil left in the bowl.' },
      ],
    },

    // Slow stage begins. In the oven the steak goes in before the potatoes, in the air fryer after them.
    {
      id: 'steak-in', part: 'Steak', hands: 'on', min: 2, method: 'sear',
      short: 'Oven timer rung: steak in. First check in {timer:steakOven}.',
      text: {
        1: 'When the Oven timer has rung, slide the sheet onto the middle rack.\nFirst check in {timer:steakOven}.',
        2: 'When the Oven timer has rung, slide the sheet onto the middle rack.\nFirst check in {timer:steakOven}.',
        4: 'When the Oven timer has rung, slide the sheet with both steaks onto the middle rack.\nFirst check in {timer:steakOven}.',
      },
      pan: 'sheet', tools: ['mitts'],
      heat: { on: 'oven', setF: 250 },
      cue: 'Nothing much. No sizzle and almost no smell is right at this heat.',
      timers: [{ id: 'steakOven', name: 'Steak', min: { 1: 22, 2: 25, 4: 26 } }],
      why: 'A slow start keeps the meat under the crust from turning gray while the middle warms.',
      wrong: [
        { sign: 'The Oven timer has not rung', fix: 'Do the potatoes first, then come back. The steak can wait on its sheet.' },
        { sign: 'It sizzles loudly right away', fix: 'The oven is too hot. Check the setting, and check the steak 8 minutes early.' },
      ],
    },
    {
      ...potatoStart, id: 'potatoes-in-sear', method: 'sear', servings: [1, 2],
      short: 'Potatoes in the right drawer for {timer:potatoes}.',
      text: 'Spread the potatoes in the right drawer. Set it as shown and cook for {timer:potatoes}.',
      heat: { on: 'fryer', right: { food: 'Potatoes', setF: 400 } },
    },
    {
      ...potatoStart, id: 'potatoes-in-fryer', method: 'fryer', servings: [1, 2],
      short: 'Potatoes in the right drawer for {timer:potatoes}.',
      text: 'Spread the potatoes in the right drawer. Set it as shown and cook for {timer:potatoes}.\nThe left drawer is for the steak.',
      heat: { on: 'fryer', right: { food: 'Potatoes', setF: 400 } },
    },
    {
      ...potatoStart, id: 'potatoes-in-four', servings: [4],
      short: 'Half the potatoes in each drawer for {timer:potatoes}.',
      text: 'Split the potatoes between both drawers. Set them as shown and cook for {timer:potatoes}.',
      heat: { on: 'fryer', left: { food: 'Half the potatoes', setF: 400 }, right: { food: 'Half the potatoes', setF: 400 } },
    },
    {
      ...steakLoad, id: 'load', servings: [1, 2],
      short: 'Blot the steak. Left drawer, first check in {timer:steakFryer}.',
      text: 'Blot the steak dry. Lay it in the left drawer with tongs.\nSet the left drawer as shown. First check in {timer:steakFryer}.',
      heat: { on: 'fryer', left: { food: 'Steak', setF: 250 }, right: { food: 'Potatoes', setF: 400 } },
    },
    { ...steakWash, id: 'wash-plate', method: 'fryer', servings: [1, 2] },

    // Butter and vegetables, while everything cooks.
    {
      id: 'herbs', part: 'Butter', hands: 'on', min: { 1: 4, 2: 4, 4: 6 },
      short: 'Lemon peel, garlic, parsley, chives, all very fine. Lemon in wedges.',
      text: 'Grate the yellow lemon peel and the garlic into a pile on the board.\nChop the parsley leaves and chives finely.\nCut the lemon into wedges.',
      tools: ['zester', 'board', 'chefKnife'],
      uses: [
        { ing: 'lemon', g: { 1: 60, 2: 60, 4: 120 }, cut: 'peel grated, then cut in wedges', eaten: 0.35 },
        { ing: 'garlic', g: { 1: 2.5, 2: 2.5, 4: 5 }, cut: 'peeled and finely grated' },
        { ing: 'parsley', g: { 1: 3.75, 2: 7.5, 4: 15 }, cut: 'finely chopped' },
        { ing: 'chives', g: { 1: 3, 2: 6, 4: 12 }, cut: 'finely sliced' },
      ],
      why: 'The garlic stays raw, so it must be very fine. A big piece tastes harsh.',
      wrong: [
        { sign: 'White bits with the lemon peel', fix: 'Pick out the big ones. The white layer is bitter. Press more lightly next time.' },
        { sign: 'The herbs clump', fix: 'They are wet. Blot them with a paper towel and keep chopping.' },
        { sign: 'A timer rings while you chop', fix: 'Put the knife down and see to the timer. The herbs can wait.' },
      ],
    },
    {
      id: 'butter', part: 'Butter', hands: 'on', min: 2,
      short: 'Mash in the herbs, lemon peel, garlic, mustard, pepper and salt. Keep some herbs back.',
      text: 'Keep a pinch of herbs for the plates. Mash the rest into the butter with a fork, with the lemon peel, garlic, mustard, pepper and salt.',
      tools: ['smallBowl', 'spoons'],
      uses: [
        { ing: 'dijon', g: { 1: 1.25, 2: 2.5, 4: 5 } },
        { ing: 'blackPepper', g: { 1: 0.575, 2: 1.15, 4: 2.3 } },
        { ing: 'kosherSalt', g: { 1: 0.35, 2: 0.7, 4: 1.4 } },
      ],
      why: 'Pepper goes in here because it would burn and turn bitter in the high heat.',
      wrong: [
        { sign: 'The butter is too hard to mash', fix: 'Press the cubes flat against the bowl one at a time, or hold the bowl in warm hands for a minute.' },
        { sign: 'It melted', fix: 'Put it in the fridge for 5 minutes, then stir again.' },
      ],
    },
    {
      id: 'taste-butter', part: 'Butter', hands: 'on', min: 1, kind: 'taste',
      short: 'Taste it: salty, bright with lemon, a little sharp from garlic.',
      text: 'Taste a little of the butter with a clean spoon. It should be salty, bright with lemon, and a little sharp from the garlic.',
      why: 'It is the only sauce, so it should taste slightly too strong alone.',
      wrong: [
        { sign: 'Flat', fix: 'Add a small pinch of salt, mash and taste again.' },
        { sign: 'Heavy or greasy', fix: 'Mash in a few drops of lemon juice from a wedge.' },
        { sign: 'Harsh from garlic', fix: 'Mash in a little more butter, or a pinch of sugar.' },
        { sign: 'Dull', fix: 'Add some of the herbs you kept back, or a little more pepper.' },
      ],
    },
    { ...potatoShake, id: 'shake-sear', method: 'sear', servings: [1, 2], heat: { on: 'fryer', right: { food: 'Potatoes', setF: 400 } } },
    { ...potatoShake, id: 'shake-fryer', method: 'fryer', servings: [1, 2], heat: { on: 'fryer', left: { food: 'Steak', setF: 250 }, right: { food: 'Potatoes', setF: 400 } } },
    { ...potatoShake, id: 'shake-four', servings: [4], heat: { on: 'fryer', left: { food: 'Half the potatoes', setF: 400 }, right: { food: 'Half the potatoes', setF: 400 } } },
    {
      id: 'asparagus', part: 'Asparagus', hands: 'on', min: { 1: 2, 2: 3, 4: 5 },
      short: 'Trim, halve and dry the asparagus. Toss with oil and salt.',
      text: 'Rinse the asparagus and dry it well. Cut off the pale, woody ends, then cut each spear in half.\nToss in the large bowl with the oil and salt.',
      tools: ['board', 'chefKnife', 'bowl', 'spoons'],
      uses: [
        { ing: 'asparagus', g: { 1: 140, 2: 280, 4: 560 }, cut: 'ends cut off, spears halved', eaten: 0.8 },
        { ing: 'oliveOil', g: { 1: 2.25, 2: 4.5, 4: 9 } },
        { ing: 'kosherSalt', g: { 1: 0.35, 2: 0.7, 4: 1.4 } },
      ],
      why: 'Halved spears lie flat in the drawer. The woody ends stay stringy however long they cook.',
      wrong: [
        { sign: 'You cannot tell where the woody part ends', fix: 'Bend one spear near the bottom. It snaps where it turns tender. Cut the rest to match.' },
        { sign: 'The spears are as thin as a pencil', fix: 'Cook them for only the last 5 minutes of the vegetable round.' },
      ],
    },
    { ...potatoOut, id: 'potatoes-out-sear', method: 'sear', servings: [1, 2], heat: { on: 'fryer', right: { food: 'Potatoes', setF: 400 } } },
    { ...potatoOut, id: 'potatoes-out-fryer', method: 'fryer', servings: [1, 2], heat: { on: 'fryer', left: { food: 'Steak', setF: 250 }, right: { food: 'Potatoes', setF: 400 } } },
    { ...potatoOut, id: 'potatoes-out-four', servings: [4], heat: { on: 'fryer', left: { food: 'Half the potatoes', setF: 400 }, right: { food: 'Half the potatoes', setF: 400 } } },
    {
      ...steakLoad, id: 'load-four', servings: [4],
      short: 'Blot the steaks. One in each drawer, first check in {timer:steakFryer}.',
      text: 'Set both hot drawers on trivets. Blot the steaks dry and lay one in each with tongs.\nSet both as shown. First check in {timer:steakFryer}.',
      heat: { on: 'fryer', left: { food: '1 steak', setF: 250 }, right: { food: '1 steak', setF: 250 } },
    },
    { ...steakWash, id: 'wash-plate-four', method: 'fryer', servings: [4] },

    // Decide before the probe goes in, so there is no arithmetic at the hot pan.
    {
      id: 'choose', part: 'Steak', hands: 'on', min: 1,
      short: 'Safe minimum {temp:steak} plus 3 minutes rest, or the preference below {temp:steak}: {lower:steak}.',
      text: 'Choose now.\nSafe minimum: {temp:steak}, then rest 3 minutes.\nPreference: medium rare at {lower:steak}, which is below the safe minimum of {temp:steak}.',
      why: 'Medium rare is a taste choice with more risk, not another safe temperature.',
      wrong: [
        { sign: 'The label says tenderized, bladed or needled', fix: 'Choose the safe minimum. Blades push germs from the surface into the middle. Steaks from warehouse stores are sometimes sold this way.' },
        { sign: 'Someone eating is pregnant, very young, over 65 or often ill', fix: 'Choose the safe minimum for their steak.' },
        { sign: 'You are not sure which you like', fix: 'Choose the safe minimum. A ribeye has enough fat to stay juicy there.' },
      ],
    },
    {
      id: 'pull-oven', part: 'Steak', hands: 'on', min: { 1: 9, 2: 10, 4: 11 }, method: 'sear',
      short: 'Steak timer: safe minimum {temp:steak}, out at {pull:steak}. Preference, below safe, {pullLower:steak}.',
      text: 'Steak timer rings: probe.\nSafe minimum {temp:steak}: out at {pull:steak}. Preference, below {temp:steak}: out at {pullLower:steak}.\nLow? Turn it, 5 more minutes.',
      pan: 'sheet', tools: ['thermometer', 'mitts', 'tongs'],
      heat: { on: 'oven', setF: 250 },
      cue: 'The outside looks gray-brown and dry, not pretty yet. The color comes from the pan.',
      check: { temp: 'steak', probe: 'In from the side to the middle of the steak, clear of fat and of the sheet.' },
      why: 'It is not done yet. The hot pan adds the last heat, so we stop early.',
      wrong: [
        { sign: 'It reads low', fix: 'Tap the Steak timer and add 5 minutes, or 3 if it is close. Wash the probe with hot soapy water after every check.' },
        { sign: 'It went past your number', fix: 'Take it out now and let it cool 5 minutes before the pan. Sear it for a shorter time.' },
        { sign: 'Two steaks read differently', fix: 'Take out the one that is ready and leave the other in.' },
        { sign: 'You have no rack', fix: 'Turn the steak over with tongs at this first check, so both sides dry. Then wash the tongs.' },
      ],
    },
    {
      id: 'pull-fryer', part: 'Steak', hands: 'on', min: { 1: 7, 2: 7, 4: 24 }, method: 'fryer',
      short: 'Steak timer: safe minimum {temp:steak}, stop at {pull:steak}. Preference, below safe, {pullLower:steak}.',
      text: 'Steak timer rings: drawer on a trivet, probe.\nSafe minimum {temp:steak}: stop at {pull:steak}. Preference, below {temp:steak}: {pullLower:steak}.\nLow? 4 more minutes.',
      pan: 'fryer', tools: ['thermometer', 'mitts', 'trivet'],
      heat: {
        1: { on: 'fryer', left: { food: 'Steak', setF: 250 } },
        2: { on: 'fryer', left: { food: 'Steak', setF: 250 } },
        4: { on: 'fryer', left: { food: '1 steak', setF: 250 }, right: { food: '1 steak', setF: 250 } },
      },
      cue: 'The outside looks gray-brown and dry, not pretty yet. The color comes next.',
      check: { temp: 'steak', probe: 'In from the side to the middle of the steak, clear of fat and of the drawer.' },
      why: 'It is not done yet. The hot round adds the last heat, so we stop early.',
      wrong: [
        { sign: 'It reads low', fix: 'Tap the Steak timer and add 4 minutes, or 2 if it is close. Wash the probe with hot soapy water after every check.' },
        { sign: 'It went past your number', fix: 'Let it cool 5 minutes on a clean plate before the hot round, then check it after 3 minutes.' },
        { sign: 'Two steaks read differently', fix: 'Take out the one that is ready and leave the other in.' },
      ],
    },

    // Cast iron: a very hot pan and a short time.
    {
      id: 'pan', part: 'Steak', hands: 'on', min: 6, method: 'sear',
      short: 'Oven off. Fan on high, window open. Heat the dry pan for {timer:pan}.',
      text: 'Turn the oven off. Leave the steak on its sheet.\nFan on high, window open. Heat the dry, empty pan on the front right burner for {timer:pan}.',
      pan: 'castIron', tools: ['mitts', 'tongs'],
      heat: { on: 'burner', burner: 'front-right', level: 'high', flame: 'Flames covering the whole base of the pan, not climbing the sides' },
      cue: 'A drop of water skitters and is gone in a second. The air above the pan shimmers.',
      timers: [{ id: 'pan', name: 'Pan', min: 5 }],
      why: 'A very hot pan makes the crust fast, before the middle can overcook.',
      wrong: [
        { sign: 'The pan smokes with nothing in it', fix: 'It is hot enough. Go to the next step now.' },
        { sign: 'The smoke alarm goes off', fix: 'Turn the burner off and open more windows. Fan a towel at the alarm. Never take its battery out.' },
        { sign: 'Your pan is stainless steel', fix: 'That works too. Heat it on medium-high for 3 minutes instead, and expect the steak to stick for the first minute.' },
        { sign: 'You need to move the pan', fix: 'The handle is as hot as the pan. Use a dry oven mitt every time.' },
      ],
    },
    {
      id: 'sear', part: 'Steak', hands: 'on', min: 4, method: 'sear',
      short: 'Pan timer: blot, oil the steak, lay it in the dry pan. Turn every minute for {timer:sear}.',
      text: {
        1: 'Pan timer rings: blot the steak and spread the oil on both sides with a spoon.\nLay it in the dry pan, away from you. Turn it every minute for {timer:sear}.',
        2: 'Pan timer rings: blot the steak and spread the oil on both sides with a spoon.\nLay it in the dry pan, away from you. Turn it every minute for {timer:sear}.',
        4: 'Pan timer rings: blot both steaks. Spread half the oil on one with a spoon.\nLay it in the dry pan, away from you. Turn it every minute for {timer:sear}.',
      },
      pan: 'castIron', tools: ['tongs', 'mitts', 'spoons'],
      heat: { on: 'burner', burner: 'front-right', level: 'high', flame: 'Flames covering the whole base of the pan, not climbing the sides' },
      cue: 'A loud, steady sizzle at once. Each side turns deep brown with darker edges.',
      uses: [{ ing: 'neutralOil', g: { 1: 9, 2: 9, 4: 18 }, eaten: 0.5 }],
      timers: [{ id: 'sear', name: 'Sear', min: 3 }],
      why: 'Turning often browns both sides while neither side gets too hot.',
      wrong: [
        { sign: 'The oil catches fire', fix: 'Burner off. Slide a metal lid or a clean baking sheet over the pan and leave it. Never use water. If it spreads, get out and call 911.' },
        { sign: 'Only a quiet sizzle', fix: 'The pan was not hot enough. Leave the steak still for a full 2 minutes before you turn it.' },
        { sign: 'It sticks', fix: 'Wait 30 seconds and try again. It lets go when the crust has formed.' },
        { sign: 'Thick smoke', fix: 'Turn the burner to medium. The pan holds plenty of heat to finish.' },
      ],
    },
    {
      id: 'finish-sear', part: 'Steak', hands: 'on', min: 3, method: 'sear',
      short: 'Sear timer: brown the fat edge, then probe. Safe minimum {temp:steak}, or preference, below it: {lower:steak}.',
      text: 'Sear timer rings: brown the fat edge for 30 seconds, then probe.\nSafe minimum {temp:steak}, or the preference below it, {lower:steak}.\nLow? Medium flame, 1 minute a side.',
      pan: 'castIron', tools: ['tongs', 'thermometer'],
      heat: { on: 'burner', burner: 'front-right', level: 'medium', flame: 'Flames under the middle of the pan only' },
      cue: 'Deep brown on both faces, and the strip of fat is golden instead of white.',
      check: { temp: 'steak', probe: 'Lift the steak with tongs. In from the side to the middle, clear of fat.' },
      why: 'For the safe minimum, it must read that number now. Then the rest counts too.',
      wrong: [
        { sign: 'It reads low', fix: 'Turn it every minute on the medium flame and check again after each 2 minutes.' },
        { sign: 'Good temperature, pale crust', fix: 'Take it out anyway. More time browns it but dries the middle. Next time, blot it better and heat the pan longer.' },
        { sign: 'The crust is getting black', fix: 'Burner off. Let the heat left in the pan finish it, turning every 30 seconds.' },
      ],
    },
    {
      id: 'second', part: 'Steak', hands: 'on', min: 7, method: 'sear', servings: [4],
      short: 'First steak to a clean plate. Oil steak two, lay it in, {timer:second}. Second steak timer: brown the fat, probe.',
      text: 'First steak onto a clean plate. High flame, 1 minute. Oil steak two, lay it in, {timer:second}.\nTurn every minute. Second steak timer rings: brown the fat, probe.',
      pan: 'castIron', tools: ['tongs', 'thermometer', 'plate', 'mitts'],
      heat: { on: 'burner', burner: 'front-right', level: 'high', flame: 'Flames covering the whole base of the pan, not climbing the sides' },
      cue: 'The same loud sizzle as the first one, and the same deep brown.',
      timers: [{ id: 'second', name: 'Second steak', min: 3 }],
      check: { temp: 'steak', probe: 'Lift the steak with tongs. In from the side to the middle, clear of fat.' },
      why: 'Two thick steaks at once would cool the pan, and both would steam.',
      wrong: [
        { sign: 'Black bits in the pan', fix: 'Burner off. Wipe them out with a thick wad of paper towel held in tongs, then heat the pan again.' },
        { sign: 'It reads low', fix: 'Turn the flame to medium and turn the steak every minute until it reads the number you chose.' },
      ],
    },

    // Air fryer: the same idea, with hot air for the crust.
    {
      id: 'crust', part: 'Steak', hands: 'on', min: { 1: 5, 2: 5, 4: 6 }, method: 'fryer',
      short: 'Steak onto a plate, blot, oil, back in. Hot setting for {timer:crust}.',
      text: {
        1: 'Lift the steak onto a plate with tongs. Blot it, oil both sides, put it back.\nTurn the left drawer up as shown. Cook for {timer:crust}.',
        2: 'Lift the steak onto a plate with tongs. Blot it, oil both sides, put it back.\nTurn the left drawer up as shown. Cook for {timer:crust}.',
        4: 'Lift the steaks onto a plate with tongs. Blot them, oil every side, put them back.\nTurn both drawers up as shown. Cook for {timer:crust}.',
      },
      pan: 'fryer', tools: ['tongs', 'mitts', 'trivet', 'spoons', 'plate'],
      heat: {
        1: { on: 'fryer', left: { food: 'Steak', setF: 400 } },
        2: { on: 'fryer', left: { food: 'Steak', setF: 400 } },
        4: { on: 'fryer', left: { food: '1 steak', setF: 400 }, right: { food: '1 steak', setF: 400 } },
      },
      cue: 'You hear sizzling within a minute or two, and the top starts to brown.',
      uses: [{ ing: 'neutralOil', g: { 1: 4.5, 2: 4.5, 4: 9 } }],
      timers: [{ id: 'crust', name: 'Crust', min: 4 }],
      why: 'A thin coat of oil carries heat into every dip in the surface, so it browns more evenly.',
      wrong: [
        { sign: 'White smoke', fix: 'Pause it. Put the steak on a clean plate, pour the fat into a heatproof bowl, and put the steak back. Turn the fan to high.' },
        { sign: 'Flames in the air fryer', fix: 'Turn it off, unplug it and keep the drawers shut. If the flames grow or spread, get out and call 911.' },
        { sign: 'The steak was wet', fix: 'Blot it again before the oil. A wet surface only steams.' },
      ],
    },
    {
      id: 'crust-turn', part: 'Steak', hands: 'on', min: 4, method: 'fryer',
      short: 'Crust timer: turn it, {timer:crustTwo} more.',
      text: { 1: 'Crust timer rings: turn the steak over with tongs.\nCook {timer:crustTwo} more.', 2: 'Crust timer rings: turn the steak over with tongs.\nCook {timer:crustTwo} more.', 4: 'Crust timer rings: turn both steaks over with tongs.\nCook {timer:crustTwo} more.' },
      pan: 'fryer', tools: ['tongs', 'mitts', 'trivet'],
      heat: {
        1: { on: 'fryer', left: { food: 'Steak', setF: 400 } },
        2: { on: 'fryer', left: { food: 'Steak', setF: 400 } },
        4: { on: 'fryer', left: { food: '1 steak', setF: 400 }, right: { food: '1 steak', setF: 400 } },
      },
      cue: 'The side now facing up turns brown, with darker fat at the edges.',
      timers: [{ id: 'crustTwo', name: 'Second side', min: 3 }],
      why: 'Heat comes from above, so each side needs its turn on top.',
      wrong: [
        { sign: 'The first side is still pale', fix: 'That is normal here. Carry on. The butter covers it, and extra time would only dry the middle.' },
        { sign: 'It sticks to the drawer', fix: 'Slide the tongs underneath and lift from below.' },
      ],
    },
    {
      id: 'finish-fryer', part: 'Steak', hands: 'on', min: 2, method: 'fryer',
      short: 'Second side timer: probe. Safe minimum {temp:steak}, or preference, below it: {lower:steak}.',
      text: 'Second side timer rings: set the drawer on a trivet and probe.\nSafe minimum {temp:steak}, or the preference below it, {lower:steak}.\nLow? 2 more minutes, check again.',
      pan: 'fryer', tools: ['thermometer', 'mitts', 'trivet'],
      heat: {
        1: { on: 'fryer', left: { food: 'Steak', setF: 400 } },
        2: { on: 'fryer', left: { food: 'Steak', setF: 400 } },
        4: { on: 'fryer', left: { food: '1 steak', setF: 400 }, right: { food: '1 steak', setF: 400 } },
      },
      cue: 'Brown all over, paler than a pan-seared steak, with crisp fat at the edge.',
      check: { temp: 'steak', probe: 'In from the side to the middle of every steak, clear of fat and of the drawer.' },
      why: 'For the safe minimum, it must read that number now. Then the rest counts too.',
      wrong: [
        { sign: 'It reads low', fix: 'Slide it back for 2 minutes at the same setting. Wash the probe with hot soapy water before each check.' },
        { sign: 'Good temperature, pale crust', fix: 'Take it out anyway. More time browns it but dries the middle.' },
        { sign: 'One steak is ready first', fix: 'Move it to the clean plate and give the other 2 more minutes.' },
      ],
    },

    // The steak rests exactly as long as the vegetables take.
    {
      id: 'rest', part: 'Steak', hands: 'on', min: 1,
      short: 'Burner or drawer off. Clean plate and tongs. Half the herb mix on top.',
      text: {
        1: 'Turn the burner or the air fryer off. With clean tongs, move it to a clean plate.\nSpread half the herb butter on top. Leave it uncovered.',
        2: 'Turn the burner or the air fryer off. With clean tongs, move it to a clean plate.\nSpread half the herb butter on top. Leave it uncovered.',
        4: 'Turn the burner or the air fryer off. With clean tongs, put both on a clean plate.\nSpread half the herb butter on top. Leave them uncovered.',
      },
      tools: ['tongs', 'plate', 'smallBowl'],
      why: 'Resting lets the juice thicken and stay in the meat instead of running onto the board.',
      wrong: [
        { sign: 'The plate or tongs touched raw steak', fix: 'Take clean ones, or wash them in hot soapy water first.' },
        { sign: 'You worry it will go cold', fix: 'A thick steak stays warm for 10 minutes. Do not wrap it. Trapped steam softens the crust.' },
      ],
    },
    {
      id: 'vegetables', part: 'Asparagus', hands: 'on', min: { 1: 8, 2: 9, 4: 11 },
      short: 'Asparagus left, potatoes right, {timer:veg}. Vegetable shake timer: shake both.',
      text: 'Asparagus in the left drawer, all the potatoes in the right. Cook both for {timer:veg}. The steak rests.\nVegetable shake timer rings: shake both.',
      pan: 'fryer', tools: ['mitts', 'trivet'],
      heat: { on: 'fryer', left: { food: 'Asparagus', setF: 400 }, right: { food: 'Potatoes', setF: 400 } },
      cue: 'Asparagus is bright green with brown tips and bends a little. Potatoes are deep gold and rattle.',
      timers: [{ id: 'veg', name: 'Vegetables', min: { 1: 7, 2: 8, 4: 10 } }, { id: 'vegShake', name: 'Vegetable shake', min: { 1: 4, 2: 4, 4: 5 } }],
      why: 'The steak needs this long to rest anyway, so everything lands on the plate hot.',
      wrong: [
        { sign: 'White smoke', fix: 'Pause it. With mitts, tip the food into a clean bowl and pour the fat into a heatproof bowl. Put the food back and carry on.' },
        { sign: 'The asparagus finishes first', fix: 'Take it out when a knife tip slides into a thick end, and let the potatoes carry on.' },
        { sign: 'A drawer is more than half full', fix: 'Take some out so air can move, and cook that part after the rest.' },
      ],
    },
    {
      id: 'dress', part: 'Asparagus', hands: 'on', min: 1,
      short: 'Vegetables timer: air fryer off. Lemon over the asparagus.',
      text: 'Vegetables timer rings: turn the air fryer off. Set both drawers on trivets.\nSqueeze lemon over the asparagus only. Keep some wedges for the plates.',
      pan: 'fryer', tools: ['mitts', 'trivet', 'tongs'],
      why: 'Lemon added before cooking would turn the asparagus a dull olive color.',
      wrong: [
        { sign: 'Lemon got on the potatoes', fix: 'Serve them right away. They soften in a few minutes but still taste good.' },
        { sign: 'The potatoes are not crisp yet', fix: 'Turn only that drawer back on for 3 minutes. The steak can wait.' },
      ],
    },
    {
      id: 'slice', part: 'Steak', hands: 'on', min: { 1: 2, 2: 2, 4: 4 },
      short: 'Find the lines in the meat. Cut across them, half an inch thick.',
      text: 'Put the steak on a clean board. Find the thin lines in the meat. That is the grain.\nCut across those lines, not along them, in slices half an inch thick.',
      tools: ['board', 'chefKnife', 'tongs'],
      why: 'Shorter fibers are easier to chew. A ribeye forgives a wrong angle, flank steak does not.',
      wrong: [
        { sign: 'The lines change direction', fix: 'A ribeye is two muscles. Cut it apart along the seam of fat, turn one piece, then slice each one across its lines.' },
        { sign: 'The slices look stringy', fix: 'You are cutting along the grain. Turn the steak a quarter turn and carry on.' },
        { sign: 'Juice runs on the board', fix: 'Pour it over the slices. Next time rest the steak a few minutes longer.' },
        { sign: 'The middle is less done than you want', fix: 'Lay the slices in a warm pan on low heat for a minute, or in a hot drawer for 1 to 2 minutes.' },
      ],
    },
    {
      id: 'taste', part: 'Plate', hands: 'on', min: 1, kind: 'taste',
      short: 'Taste a potato and a spear. Fix the salt and lemon.',
      text: 'Taste one potato and one piece of asparagus. The potato should be salty and crisp, the asparagus fresh and lemony.',
      why: 'The steak is rich, so the vegetables have to taste bright beside it.',
      wrong: [
        { sign: 'Flat', fix: 'Sprinkle on a small pinch of salt while they are hot, toss and taste again.' },
        { sign: 'Heavy', fix: 'Squeeze a little more lemon over the asparagus.' },
        { sign: 'Dull', fix: 'Toss in some of the herbs you kept back, or a little black pepper.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: { 1: 2, 2: 3, 4: 4 }, kind: 'plate',
      short: 'Plate it. Rest of the herb mix on the hot slices.',
      text: 'Fan the slices on the plate with the vegetables beside them.\nPut the rest of the herb butter on the hot slices.',
      tools: ['plate', 'tongs'],
      why: 'Butter added now melts into the cut sides, which had no salt of their own.',
      wrong: [
        { sign: 'The butter will not melt', fix: 'Spread it thinly over the slices and pour the warm juices from the resting plate on top.' },
        { sign: 'It all looks brown', fix: 'Turn a few rosy sides up, then add the herbs and the lemon wedge.' },
      ],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 20, kind: 'eat',
      short: 'Eat. Leftovers in the fridge within 2 hours, eaten by {day:3}.',
      text: 'Sit down and eat while the crust is crisp.\nLeftovers go in a shallow box in the fridge within 2 hours. Eat by {day:3}.',
      wrong: [
        { sign: 'The steak tastes flat', fix: 'Squeeze the lemon wedge over it. If it still tastes flat, add a small pinch of salt.' },
        { sign: 'You want to reheat leftovers', fix: 'Heat the slices to {temp:leftovers}. They will be well done, so cut them small and eat them with something saucy.' },
        { sign: 'The cast iron pan is still on the stove', fix: 'Leave it until it is cool. Then wash it by hand, dry it at once and rub it with a drop of oil.' },
      ],
    },
  ],
  cookedG: { 1: 395, 2: 790, 4: 1580 },
  swaps: [
    {
      out: 'butter', in: 'greekYogurt', ratio: 2, lighter: true, note: 'A cool, tangy herb sauce in place of the butter, with much less saturated fat. Spoon it on at the table, not on the resting steak.',
      text: {
        measure: 'Put the yogurt in the small bowl and keep it in the fridge.\nMeasure the steak salt onto a saucer. Put the salt away.',
        butter: 'Keep a pinch of herbs for the plates. Stir the rest into the yogurt, with the lemon peel, garlic, mustard, pepper and salt.',
        'taste-butter': 'Taste a little of the yogurt with a clean spoon. It should be salty, bright with lemon, and a little sharp from the garlic.',
        rest: 'Turn the burner or the air fryer off. With clean tongs, move it to a clean plate.\nLeave it uncovered. Keep the yogurt for the plates.',
        plate: 'Fan the slices on the plate with the vegetables beside them.\nSpoon the herb yogurt next to the hot slices.',
      },
    },
    {
      out: 'asparagus', in: 'broccolini', ratio: 1, note: 'Browns more at the tips and tastes a little bitter, which suits a rich steak.',
      text: {
        asparagus: 'Rinse the broccolini and dry it well. Cut off the dry ends, then cut thick stems in half lengthwise.\nToss in the large bowl with the oil and salt.',
        vegetables: 'Broccolini in the left drawer, all the potatoes in the right. Cook both for {timer:veg}. The steak rests.\nVegetable shake timer rings: shake both.',
        dress: 'Vegetables timer rings: turn the air fryer off. Set both drawers on trivets.\nSqueeze lemon over the broccolini only. Keep some wedges for the plates.',
        taste: 'Taste one potato and one piece of broccolini. The potato should be salty and crisp, the broccolini fresh and lemony.',
      },
    },
  ],
  plating: [
    'Potatoes in a pile at the back.',
    'Asparagus beside them, tips all one way.',
    'Steak slices in front, fanned, rosy side up.',
    'Herb butter on the hot meat.',
    'Kept herbs over the top, lemon at the edge.',
  ],
  // Written from search excerpts of these pages. The pages themselves could not be opened from the machine this was written on.
  sources: [
    { name: "America's Test Kitchen: Reverse-Seared Strip Steaks with Cowboy Butter", url: 'https://www.americastestkitchen.com/recipes/16110-reverse-seared-strip-steaks-with-cowboy-butter' },
    { name: "America's Test Kitchen: How to Cook a Juicy Steak", url: 'https://www.americastestkitchen.com/articles/1918-4-steps-for-making-the-juiciest-steak' },
    { name: 'Jessica Gavin: Reverse Sear Steak', url: 'https://www.jessicagavin.com/how-to-reverse-sear-a-steak/' },
    { name: "America's Test Kitchen: Perfect Cast Iron Steak", url: 'https://www.americastestkitchen.com/articles/334-perfect-cast-iron-steak' },
    { name: "America's Test Kitchen: How to Cook Steak in an Air Fryer", url: 'https://www.americastestkitchen.com/articles/5559-how-to-cook-steak-in-an-air-fryer-in-4-simple-steps' },
    { name: 'Wholesome Yum: Air Fryer Steak', url: 'https://www.wholesomeyum.com/air-fryer-steak/' },
    { name: "America's Test Kitchen: Air-Fryer Roasted Asparagus", url: 'https://www.americastestkitchen.com/recipes/12465-air-fryer-roasted-asparagus' },
    { name: "America's Test Kitchen: Air-Fryer Roasted Potatoes with Parsley, Lemon, and Garlic", url: 'https://www.americastestkitchen.com/recipes/14769-air-fryer-roasted-potatoes-with-parsley-lemon-and-garlic' },
    { name: 'USDA FSIS: Safe Minimum Internal Temperature Chart', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart' },
    { name: 'USDA FSIS: Mechanically Tenderized Beef', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/meat-fish/mechanically-tenderized-beef' },
  ],
} satisfies Recipe;
