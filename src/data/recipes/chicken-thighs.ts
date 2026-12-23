import type { Recipe } from '../types.ts';

export default {
  id: 'chicken-thighs',
  name: 'Crispy Chicken Thighs and Potatoes',
  line: 'Crackling chicken skin, browned potatoes, and green beans with lemon.',
  tag: 'B',
  level: 1,
  skills: ['Crisping chicken skin', 'Using a thermometer', 'Balancing a lemon sauce'],
  packs: true,
  tested: false,
  methods: ['fryer', 'oven'],
  scaleNote: {
    fryer: { 1: 'One large thigh.', 2: 'One large thigh each.', 4: 'One large thigh each, in two rounds.' },
    oven: { 1: 'One large thigh.', 2: 'One large thigh each.', 4: 'One large thigh each, all on one 18 by 13 inch sheet.' },
  },
  steps: [
    // Oven first, so it heats during the prep.
    {
      id: 'empty', part: 'Oven', hands: 'on', min: 4, method: 'oven', kind: 'empty-oven',
      text: 'Empty the oven completely, and the drawer underneath. Slide the baking sheet in to check it fits, then take it out.',
      tools: ['sheet'],
      why: 'Forgotten pans smoke or warp. Fit and racks are only safe to sort out while it is cold.',
      wrong: [
        { sign: 'The sheet does not fit', fix: 'Stop here and use the air fryer version. The door must close fully.' },
        { sign: 'Nowhere to put the pans', fix: 'Stack them on the table or floor, away from the stove. They go back once the oven is cold.' },
        { sign: 'Old grease or crumbs on the oven floor', fix: 'Wipe them out now while it is cold. They will smoke at this heat.' },
      ],
    },
    {
      id: 'preheat', part: 'Oven', hands: 'on', min: { 1: 7, 2: 4, 4: 2 }, method: 'oven', kind: 'preheat',
      text: 'Put one rack in the middle. Set the oven as shown and let it heat for {timer:oven} while you prep.',
      heat: { on: 'oven', setF: 450 },
      cue: 'The preheat light goes off or it beeps, and you feel strong heat when you crack the door.',
      timers: [{ id: 'oven', name: 'Oven', min: 20 }],
      why: 'A gas oven often beeps before its walls are hot. The extra minutes help the skin crisp.',
      wrong: [
        { sign: 'You smell gas and it is not lighting', fix: 'Turn the knob off and touch no switches or flames. If the smell is strong or stays, leave and call the gas company from outside.' },
        { sign: 'It smokes while heating', fix: 'Turn it off and let it cool. Look again for a forgotten pan or spilled grease.' },
      ],
    },

    // Potatoes are cut before any raw chicken comes out.
    {
      id: 'cut', part: 'Potatoes', hands: 'on', min: { 1: 3, 2: 5, 4: 9 },
      text: 'Scrub the potatoes and dry them well. Cut into quarters, about 1 inch thick, and put them in the large bowl.',
      tools: ['board', 'chefKnife', 'bowl', 'scale'],
      uses: [{ ing: 'yukonGold', g: { 1: 220, 2: 440, 4: 880 }, cut: 'quartered, skin on' }],
      why: 'Even pieces finish together. Dry ones brown, wet ones steam.',
      wrong: [
        { sign: 'The potato rolls under the knife', fix: 'Cut it in half first, then lay the flat side down for the next cut.' },
        { sign: 'Pieces are different sizes', fix: 'Cut the big ones again. Match the size, not the shape.' },
        { sign: 'Cut sides look wet', fix: 'Blot them with a paper towel before any oil goes on.' },
      ],
    },

    // Four servings in the air fryer: potatoes take both drawers first.
    {
      id: 'potatoes-first', part: 'Potatoes', hands: 'on', min: 3, method: 'fryer', servings: [4],
      text: 'Toss the potatoes with the oil and salt. Split them between both drawers and cook for {timer:potatoesFirst}.',
      pan: 'fryer', tools: ['bowl'],
      heat: { on: 'fryer', left: { food: 'Half the potatoes', setF: 400 }, right: { food: 'Half the potatoes', setF: 400 } },
      cue: 'Every piece is shiny with oil going in, and you hear a steady sizzle within a few minutes.',
      uses: [{ ing: 'oliveOil', g: 27 }, { ing: 'kosherSalt', g: 5.6 }],
      timers: [{ id: 'potatoesFirst', name: 'Potatoes', min: 24 }, { id: 'shakeFirst', name: 'Potato shake', min: 12 }],
      why: 'Four thighs and all the potatoes crowd the drawers. Two rounds keep both crisp.',
      wrong: [
        { sign: 'Potatoes are piled up', fix: 'Shake them level. One layer with a few overlaps is fine.' },
        { sign: 'Dry white patches on some pieces', fix: 'Toss again so they pick up the oil left in the bowl.' },
      ],
    },
    {
      id: 'mix', part: 'Chicken', hands: 'on', min: 2,
      text: 'Mix the salt, pepper, paprika and garlic powder in the small bowl.\nPut the jars away before the chicken comes out.',
      tools: ['spoons', 'smallBowl'],
      uses: [
        { ing: 'kosherSalt', g: { 1: 1.4, 2: 2.8, 4: 5.6 } },
        { ing: 'smokedPaprika', g: { 1: 1.15, 2: 2.3, 4: 4.6 } },
        { ing: 'garlicPowder', g: { 1: 0.775, 2: 1.55, 4: 3.1 } },
        { ing: 'blackPepper', g: { 1: 0.575, 2: 1.15, 4: 2.3 } },
      ],
      why: 'Hands that touched raw chicken should never touch a spice jar.',
      wrong: [
        { sign: 'The garlic powder is in lumps', fix: 'Crush them against the bowl with the back of a spoon.' },
        { sign: 'You seasoned the chicken last night', fix: 'Skip this step. If you only salted it, mix just the spices.' },
      ],
    },
    {
      id: 'shake-first', part: 'Potatoes', hands: 'off', min: 10, method: 'fryer', servings: [4],
      text: 'Set the table and clear up.\nPotato shake timer rings: pull out each drawer, shake it hard, and slide it back.',
      pan: 'fryer', tools: ['mitts', 'trivet'],
      heat: { on: 'fryer', left: { food: 'Half the potatoes', setF: 400 }, right: { food: 'Half the potatoes', setF: 400 } },
      cue: 'Pieces move freely and a few edges are turning gold.',
      wrong: [
        { sign: 'Potatoes stick to the drawer', fix: 'Give them 2 more minutes, then nudge them loose with tongs. They let go once a crust forms.' },
        { sign: 'One drawer is much paler', fix: 'Swap the two drawers if yours allow it, or give the pale one a few more minutes.' },
      ],
    },
    {
      id: 'potatoes-out', part: 'Potatoes', hands: 'off', min: 13, method: 'fryer', servings: [4],
      text: 'When the Potatoes timer rings, spread them on two big plates, uncovered.\nKeep them well away from where the raw chicken will be.',
      pan: 'fryer', tools: ['mitts', 'trivet', 'plate'],
      heat: { on: 'fryer', left: { food: 'Half the potatoes', setF: 400 }, right: { food: 'Half the potatoes', setF: 400 } },
      cue: 'Light gold all over, and a knife tip slides into the biggest piece with no crunch.',
      why: 'They crisp again later. Spread out, they lose steam instead of going soggy.',
      wrong: [
        { sign: 'Still hard in the middle', fix: 'Cook 4 more minutes and test again. They will not soften on the plate.' },
        { sign: 'Already deep brown', fix: 'Take them out now. In the last round, add them for only the final 5 minutes.' },
        { sign: 'Raw chicken juice got on them', fix: 'Throw those pieces away and move the plates farther off.' },
      ],
    },

    // Oven: everything goes on one sheet.
    {
      id: 'potatoes-sheet', part: 'Potatoes', hands: 'on', min: { 1: 2, 2: 2, 4: 3 }, method: 'oven',
      text: {
        1: 'Toss the potatoes with the oil and salt. Lay them cut side down on the sheet, with a gap for the chicken.',
        2: 'Toss the potatoes with the oil and salt. Lay them cut side down on the sheet, with two gaps for the chicken.',
        4: 'Toss the potatoes with the oil and salt. Lay them cut side down on the sheet, with four gaps for the chicken.',
      },
      pan: 'sheet', tools: ['bowl'],
      uses: [{ ing: 'oliveOil', g: { 1: 6.75, 2: 13.5, 4: 27 } }, { ing: 'kosherSalt', g: { 1: 1.4, 2: 2.8, 4: 5.6 } }],
      why: 'The side touching metal turns brownest. Potatoes under the chicken would steam.',
      wrong: [
        { sign: 'Potatoes are stacked up', fix: 'Take out what does not fit in one layer. Box it in the fridge and roast it tomorrow.' },
        { sign: 'Dry white patches on some pieces', fix: 'Rub them around in the oil left in the bowl, then lay them back down.' },
      ],
    },

    // Raw chicken: dry, season, load, wash, then switch on with clean hands.
    {
      id: 'drawers-out', part: 'Chicken', hands: 'on', min: 1, method: 'fryer',
      text: {
        1: 'With the air fryer off, pull out the left drawer and set it on the trivet, right next to the cutting board.',
        2: 'With the air fryer off, pull out the left drawer and set it on the trivet, right next to the cutting board.',
        4: 'Turn the air fryer off. Use mitts to set both hot drawers on trivets by the board. Put clean tongs beside them.',
      },
      pan: 'fryer', tools: ['trivet', 'mitts', 'tongs', 'board'],
      why: 'With the drawer already out, raw chicken hands never touch a handle.',
      wrong: [
        { sign: 'The metal rack is not in the drawer', fix: 'Put it in now. Chicken sitting in its own fat goes soft underneath.' },
        { sign: 'The drawers just held potatoes', fix: 'They are still burning hot. Move them only with mitts, and keep sleeves and arms clear of the metal.' },
        { sign: 'No room by the board', fix: 'Clear a space first. Nothing you will eat raw should sit close by.' },
      ],
    },
    {
      id: 'dry', part: 'Chicken', hands: 'on', raw: true, min: { 1: 2, 2: 2, 4: 3 },
      text: 'Take out the chicken. Do not rinse it.\nPat it very dry, then prick the skin about 12 times with the knife tip.',
      tools: ['board', 'chefKnife'],
      uses: [{ ing: 'chickenThighs', g: { 1: 225, 2: 450, 4: 900 } }],
      why: 'Water stops skin crisping. The holes let the fat underneath drain out.',
      wrong: [
        { sign: 'Paper towels keep coming away wet', fix: 'Use fresh ones, and dry the underside too. Stop when a towel comes away nearly dry.' },
        { sign: 'You seasoned it last night', fix: 'Blot it lightly so the spices stay on, prick the skin, and skip the next step. Wash the plate it sat on along with the board.' },
        { sign: 'It smells sour or feels slimy', fix: 'Throw it away. Washing or cooking will not make it safe.' },
      ],
    },
    {
      id: 'season', part: 'Chicken', hands: 'on', raw: true, min: { 1: 1, 2: 2, 4: 3 },
      text: 'Rub the spice mix all over the chicken, both sides.\nThrow away any mix left in the bowl.',
      tools: ['smallBowl', 'board'],
      why: 'Optional: do this the night before. Keep it uncovered on a rimmed plate, on the lowest fridge shelf.',
      wrong: [
        { sign: 'The spices clump', fix: 'The skin is still damp. Pat it dry and rub what is left over the bare spots.' },
        { sign: 'The skin slides off', fix: 'Pull it back so it covers the top of the meat. It shrinks as it cooks.' },
        { sign: 'You touched a jar, handle or phone', fix: 'Clean it with hot soapy water or a disinfecting wipe when you wash up in a moment.' },
      ],
    },
    {
      id: 'load-fryer', part: 'Chicken', hands: 'on', min: 1, method: 'fryer',
      text: {
        1: 'Lay the thigh in the middle of the drawer, skin side up. Touch only the chicken, not the drawer or handle.',
        2: 'Lay both thighs in the drawer, skin side up, with space between. Touch only the chicken, not the drawer or handle.',
        4: 'With the clean tongs, lay two thighs in each drawer, skin side up, with space between. Keep fingers off the hot metal.',
      },
      pan: 'fryer',
      why: 'The hot air comes from above, so skin facing up crisps without flipping.',
      wrong: [
        { sign: 'The thighs touch each other', fix: 'Turn them so the thick ends face opposite corners. Air has to reach the sides.' },
        { sign: 'You touched the drawer or handle', fix: 'Do not slide it in yet. Wipe it with hot soapy water when you wash up. If the metal is hot, let it cool first.' },
        { sign: 'The skin has folded under', fix: 'Stretch it flat over the top so all of it faces the heat.' },
      ],
    },
    {
      id: 'load-sheet', part: 'Chicken', hands: 'on', min: 1, method: 'oven',
      text: {
        1: 'Lay the thigh in the gap, on bare metal, skin side up. Touch only the chicken, not the rim of the sheet.',
        2: 'Lay the thighs in the gaps, on bare metal, skin side up. Touch only the chicken, not the rim of the sheet.',
        4: 'Lay the thighs in the gaps, on bare metal, skin side up. Touch only the chicken, not the rim of the sheet.',
      },
      pan: 'sheet',
      why: 'Skin facing up stays above the juices, so it crisps instead of stewing.',
      wrong: [
        { sign: 'Chicken is sitting on potatoes', fix: 'Nudge them out from under it. Trapped potatoes stay pale and soft.' },
        { sign: 'The skin has folded under', fix: 'Stretch it flat over the top so all of it faces the heat.' },
        { sign: 'You touched the rim', fix: 'Wipe it with hot soapy water when you wash up, before you lift the sheet.' },
      ],
    },
    {
      id: 'wash', part: 'Chicken', hands: 'on', min: 3, kind: 'wash',
      text: {
        1: 'Trash wrapper and towels. Wash board, knife, bowl in hot soapy water.\nWipe counter, faucet, handles. Disinfecting wipe for this phone. Hands last, 20 seconds.',
        2: 'Trash wrapper and towels. Wash board, knife, bowl in hot soapy water.\nWipe counter, faucet, handles. Disinfecting wipe for this phone. Hands last, 20 seconds.',
        4: 'Trash wrapper, towels. Hot soapy wash: board, knife, bowl, any tongs.\nWipe counter, faucet, handles. Disinfecting wipe for this phone. Hands last, 20 seconds.',
      },
      tools: ['board', 'chefKnife', 'smallBowl', 'tongs'],
      why: 'Hands go last because they touch everything else.',
      wrong: [
        { sign: 'You touched a raw chicken spot after washing', fix: 'Wipe the spot with hot soapy water, then wash your hands again for 20 seconds. Never wash the chicken itself.' },
        { sign: 'The sink has chicken juice in it', fix: 'Wash the sink with hot soapy water before any food or clean dish goes in.' },
        { sign: 'The dish towel touched raw chicken', fix: 'Put it in the laundry and take a clean one.' },
      ],
    },
    {
      id: 'start-fryer', part: 'Chicken', hands: 'on', min: 1, method: 'fryer', servings: [1, 2],
      text: 'Slide the left drawer in and set it as shown. Cook for {timer:chicken}.\nThe potatoes join in {timer:startPotatoes}.',
      pan: 'fryer',
      heat: { on: 'fryer', left: { food: 'Chicken', setF: 380 } },
      cue: 'The fan is running, and you hear sizzling after about 5 minutes.',
      timers: [{ id: 'chicken', name: 'Chicken', min: { 1: 26, 2: 28, 4: 28 } }, { id: 'startPotatoes', name: 'Add potatoes', min: { 1: 13, 2: 11, 4: 11 } }],
      why: 'A late start for the potatoes means everything finishes together.',
      wrong: [
        { sign: 'It will not start', fix: 'Push the drawer in until it clicks. Most air fryers stay off if a drawer is slightly open.' },
        { sign: 'It wants both drawers set', fix: 'Choose the left drawer only. Turn off any setting that matches or syncs the two.' },
        { sign: 'White smoke', fix: 'Pause it. With mitts and tongs, move the chicken to a plate, pour the fat into a heatproof bowl and put the chicken back. Wash the plate, tongs and bowl.' },
        { sign: 'Flames in the air fryer', fix: 'Turn it off, unplug it and keep the drawers shut. If the flames grow or spread, get out and call 911.' },
      ],
    },
    {
      id: 'start-fryer-four', part: 'Chicken', hands: 'on', min: 1, method: 'fryer', servings: [4],
      text: 'Slide both drawers in and set them as shown. Cook for {timer:chickenRound}.',
      pan: 'fryer',
      heat: { on: 'fryer', left: { food: '2 thighs', setF: 380 }, right: { food: '2 thighs', setF: 380 } },
      cue: 'The fan is running, and you hear sizzling after about 5 minutes.',
      timers: [{ id: 'chickenRound', name: 'Chicken', min: 28 }],
      why: 'Slightly cooler than the potatoes, so the paprika browns instead of burning.',
      wrong: [
        { sign: 'It will not start', fix: 'Push both drawers in until they click. Most air fryers stay off if one is slightly open.' },
        { sign: 'White smoke', fix: 'Pause it. With mitts and tongs, move the chicken to a plate, pour the fat into a heatproof bowl and put the chicken back. Wash the plate, tongs and bowl.' },
        { sign: 'Flames in the air fryer', fix: 'Turn it off, unplug it and keep the drawers shut. If the flames grow or spread, get out and call 911.' },
      ],
    },
    {
      id: 'oven-in', part: 'Chicken', hands: 'on', min: 1, method: 'oven',
      text: 'When the Oven timer has rung and the oven is fully hot, slide the sheet onto the middle rack.\nRoast for {timer:chickenOven}.',
      pan: 'sheet', tools: ['mitts', 'trivet'],
      heat: { on: 'oven', setF: 450 },
      cue: 'You hear sizzling within about 8 minutes.',
      timers: [{ id: 'chickenOven', name: 'Chicken', min: { 1: 28, 2: 30, 4: 32 } }],
      why: 'High heat crisps the skin and browns the potatoes at the same time.',
      wrong: [
        { sign: 'The oven is not hot yet', fix: 'Wait. A slow start gives you rubbery skin and pale potatoes.' },
        { sign: 'Smoke after a while', fix: 'A little haze is normal. Turn the fan to high and the oven down a little. Never move a hot rack.' },
        { sign: 'Flames in the oven', fix: 'Turn it off and keep the door shut until they are out. If they grow or spread, get out and call 911.' },
      ],
    },

    // Sauce, while the chicken cooks.
    {
      id: 'lemon', part: 'Sauce', hands: 'on', min: { 1: 2, 2: 3, 4: 4 },
      text: {
        1: 'Rinse and dry the lemon half. Grate only the yellow skin into the small bowl, then cut it into 2 wedges.',
        2: 'Rinse and dry the lemon. Grate only the yellow skin into the small bowl, then cut it into 4 wedges.',
        4: 'Rinse and dry both lemons. Grate only the yellow skin into the small bowl, then cut each one into 4 wedges.',
      },
      tools: ['zester', 'smallBowl', 'board', 'chefKnife'],
      uses: [{ ing: 'lemon', g: { 1: 60, 2: 120, 4: 240 }, cut: 'peel grated, then cut in wedges' }],
      why: 'The yellow skin holds the fragrance. The white layer under it is bitter.',
      wrong: [
        { sign: 'White bits in the bowl', fix: 'Pick out the big ones, then press more lightly and turn the lemon after each stroke.' },
        { sign: 'The peel sticks to the grater', fix: 'Tap the grater on the bowl, or scrape the back with a spoon.' },
      ],
    },
    {
      id: 'parsley', part: 'Sauce', hands: 'on', min: { 1: 2, 2: 2, 4: 3 },
      text: 'Rinse and dry the parsley. Chop the leaves finely. Keep a pinch for the plates and add the rest to the lemon.',
      tools: ['board', 'chefKnife'],
      uses: [{ ing: 'parsley', g: { 1: 7.5, 2: 15, 4: 30 }, cut: 'finely chopped' }],
      why: 'Wet parsley turns to paste and waters down the sauce.',
      wrong: [
        { sign: 'It clumps and stains the board green', fix: 'It is wet. Blot it with a paper towel, then keep chopping.' },
        { sign: 'Stringy bits', fix: 'Those are the thick stems. Pull them out. Thin stems are fine.' },
      ],
    },
    {
      id: 'sauce', part: 'Sauce', hands: 'on', min: { 1: 1, 2: 1, 4: 2 },
      text: 'Squeeze half the lemon wedges into the bowl. Stir in the oil, mustard and salt. Save the other wedges.',
      tools: ['smallBowl', 'spoons'],
      uses: [
        { ing: 'oliveOil', g: { 1: 13.5, 2: 27, 4: 54 } },
        { ing: 'dijon', g: { 1: 2.5, 2: 5, 4: 10 } },
        { ing: 'kosherSalt', g: { 1: 0.35, 2: 0.7, 4: 1.4 } },
      ],
      why: 'Mustard helps the oil and lemon stay mixed.',
      wrong: [
        { sign: 'Oil floats on top', fix: 'Stir hard with a fork for 20 seconds. Stir again just before serving.' },
        { sign: 'Seeds in the sauce', fix: 'Lift them out with a spoon. Next time, squeeze through your fingers.' },
        { sign: 'The Add potatoes timer rings first', fix: 'Do the potatoes now and finish the sauce after. It will wait.' },
      ],
    },
    {
      id: 'taste-sauce', part: 'Sauce', hands: 'on', min: 1, kind: 'taste',
      text: 'Taste the sauce with a clean spoon. It should be bright, salty and a little too sharp to eat alone.',
      why: 'It has to season plain beans and cut through rich chicken.',
      wrong: [
        { sign: 'Flat', fix: 'Add a pinch of salt, stir and taste again.' },
        { sign: 'Harsh or sour', fix: 'Stir in a small spoon of oil. If it still bites, add a pinch of sugar.' },
        { sign: 'Heavy or oily', fix: 'Squeeze in a little more lemon.' },
      ],
    },

    // One or two servings: potatoes join in the right drawer.
    {
      id: 'potatoes-fryer', part: 'Potatoes', hands: 'on', min: { 1: 7, 2: 4, 4: 4 }, method: 'fryer', servings: [1, 2],
      text: 'Toss the potatoes with the oil and salt.\nAdd potatoes timer rings: spread them in the right drawer for {timer:potatoes}.',
      pan: 'fryer', tools: ['bowl', 'mitts', 'trivet'],
      heat: { on: 'fryer', left: { food: 'Chicken', setF: 380 }, right: { food: 'Potatoes', setF: 400 } },
      cue: 'Every piece is shiny with oil going in, and you hear a sizzle within a few minutes.',
      uses: [{ ing: 'oliveOil', g: { 1: 6.75, 2: 13.5, 4: 27 } }, { ing: 'kosherSalt', g: { 1: 1.4, 2: 2.8, 4: 5.6 } }],
      timers: [{ id: 'potatoes', name: 'Potatoes', min: { 1: 24, 2: 30, 4: 30 } }, { id: 'shakePotatoes', name: 'Potato shake', min: { 1: 11, 2: 15, 4: 15 } }],
      why: 'Starting now, they finish just after the beans.',
      wrong: [
        { sign: 'You are running late', fix: 'That is fine. Start them now. The chicken can rest a few extra minutes, uncovered.' },
        { sign: 'The left drawer stopped', fix: 'Some models pause when you change a setting. Press start again and check that both drawers are running.' },
        { sign: 'Potatoes are piled up', fix: 'Shake them level. One layer with a few overlaps is fine.' },
      ],
    },
    {
      id: 'beans-toss', part: 'Beans', hands: 'on', min: { 1: 1, 2: 1, 4: 2 },
      text: 'Wipe out the large bowl. Rinse the beans and dry them well, then toss them with the oil and salt.',
      tools: ['bowl', 'spoons'],
      uses: [
        { ing: 'greenBeans', g: { 1: 85, 2: 170, 4: 340 } },
        { ing: 'oliveOil', g: { 1: 2.25, 2: 4.5, 4: 9 } },
        { ing: 'kosherSalt', g: { 1: 0.7, 2: 1.4, 4: 2.8 } },
      ],
      why: 'Dry beans blister and brown. Wet ones steam and turn dull.',
      wrong: [
        { sign: 'Hard stem ends still on', fix: 'Line up a handful and cut the stem ends off together. The thin tails are fine to eat.' },
        { sign: 'Oil pools in the bowl', fix: 'The beans were wet. Lift them out and leave the puddle behind.' },
      ],
    },
    {
      id: 'shake', part: 'Potatoes', hands: 'off', min: { 1: 10, 2: 14, 4: 14 }, method: 'fryer', servings: [1, 2],
      text: 'Clear up and set out the plates.\nPotato shake timer rings: pull out the right drawer, shake it hard, slide it back.',
      pan: 'fryer', tools: ['mitts', 'trivet'],
      heat: { on: 'fryer', left: { food: 'Chicken', setF: 380 }, right: { food: 'Potatoes', setF: 400 } },
      cue: 'Pieces move freely and the edges are turning gold.',
      why: 'Shaking turns fresh sides toward the hot air.',
      wrong: [
        { sign: 'Potatoes stick to the drawer', fix: 'Give them 2 more minutes, then nudge them loose with tongs. They let go once a crust forms.' },
        { sign: 'Still pale and wet looking', fix: 'They are crowded or damp. Spread them out and expect 3 to 5 extra minutes.' },
      ],
    },

    // Check the chicken, then the beans take its place while it rests.
    {
      id: 'check-fryer', part: 'Chicken', hands: 'on', min: { 1: 3, 2: 3, 4: 18 }, method: 'fryer',
      text: {
        1: 'Chicken timer rings: set its drawer on the trivet.\nProbe for {temp:thighs}. If low, put the drawer back for 3 minutes, check again.',
        2: 'Chicken timer rings: set its drawer on the trivet.\nProbe both for {temp:thighs}. If one is low, put the drawer back for 3 minutes, check again.',
        4: 'Chicken timer rings: set both drawers on trivets.\nProbe all four for {temp:thighs}. If any is low, put both drawers back for 3 minutes, check again.',
      },
      pan: 'fryer', tools: ['thermometer', 'mitts', 'trivet'],
      heat: {
        1: { on: 'fryer', left: { food: 'Chicken', setF: 380 }, right: { food: 'Potatoes', setF: 400 } },
        2: { on: 'fryer', left: { food: 'Chicken', setF: 380 }, right: { food: 'Potatoes', setF: 400 } },
        4: { on: 'fryer', left: { food: '2 thighs', setF: 380 }, right: { food: '2 thighs', setF: 380 } },
      },
      cue: 'Skin is deep reddish brown, tight and dry.',
      check: { temp: 'thighs', probe: 'In from the side, thickest part of every thigh, clear of the bone.' },
      why: 'Thighs turn tender hotter than they turn safe. Never count on resting to finish them.',
      wrong: [
        { sign: 'A thigh reads low', fix: 'Tap the Chicken timer and add 3 minutes. Wash the probe with hot soapy water before it goes into any thigh again. Cooked thighs can come out first.' },
        { sign: 'Hot enough, but the skin is soft', fix: 'Raise that drawer to the potato setting for 2 to 4 minutes and watch it.' },
        { sign: 'The number jumps very high', fix: 'You hit bone or poked through. Pull back a little and try another spot.' },
      ],
    },
    {
      id: 'check-oven', part: 'Chicken', hands: 'on', min: { 1: 22, 2: 23, 4: 22 }, method: 'oven',
      text: {
        1: 'Chicken timer rings: set the sheet on the stove, burners off.\nProbe for {temp:thighs}. If low, back in the oven for 4 minutes, check again.',
        2: 'Chicken timer rings: set the sheet on the stove, burners off.\nProbe both for {temp:thighs}. If low, back in the oven for 4 minutes, check again.',
        4: 'Chicken timer rings: set the sheet on the stove, burners off.\nProbe all for {temp:thighs}. If low, back in the oven for 4 minutes, check again.',
      },
      pan: 'sheet', tools: ['thermometer', 'mitts', 'trivet'],
      heat: { on: 'oven', setF: 450 },
      cue: 'Skin is deep reddish brown, tight and dry.',
      check: { temp: 'thighs', probe: 'In from the side, thickest part of every thigh, clear of the bone.' },
      why: 'Carry the sheet level, it holds hot fat. Never count on resting to finish chicken.',
      wrong: [
        { sign: 'A thigh reads low', fix: 'Tap the Chicken timer and add 4 minutes. Wash the probe with hot soapy water before it goes into any thigh again. Cooked thighs can come out first.' },
        { sign: 'Hot enough, but the skin is soft', fix: 'Roast 3 to 5 more minutes and watch it. Thighs stay juicy with the extra time.' },
        { sign: 'The number jumps very high', fix: 'You hit bone or poked through. Pull back a little and try another spot.' },
      ],
    },
    {
      id: 'rest', part: 'Chicken', hands: 'on', min: 1,
      text: 'Use clean tongs to move the chicken to a clean plate, skin side up. Leave it uncovered while the beans cook.',
      tools: ['tongs', 'plate'],
      why: 'Resting keeps the juice in the meat. A cover would steam the skin soft.',
      wrong: [
        { sign: 'The skin sticks', fix: 'Slide the tongs or a thin spatula under the meat and lift from below. Do not pull by the skin.' },
        { sign: 'The tongs or plate touched raw chicken', fix: 'Wash them with hot soapy water, or take clean ones, before they touch the cooked chicken.' },
        { sign: 'Hot fat drips', fix: 'Hold the plate close and let each thigh drain for a second before you move it.' },
      ],
    },
    {
      id: 'beans-fryer', part: 'Beans', hands: 'on', min: { 1: 9, 2: 11, 4: 13 }, method: 'fryer',
      text: {
        1: 'Put the beans in the empty left drawer for {timer:beans}. Leave the potatoes going.\nBean shake timer rings: shake them once.',
        2: 'Put the beans in the empty left drawer for {timer:beans}. Leave the potatoes going.\nBean shake timer rings: shake them once.',
        4: 'Put the beans in the left drawer and all the potatoes in the right. Cook both for {timer:beans}.\nBean shake timer rings: shake both once.',
      },
      pan: 'fryer', tools: ['mitts', 'trivet'],
      heat: { on: 'fryer', left: { food: 'Green beans', setF: 390 }, right: { food: 'Potatoes', setF: 400 } },
      cue: 'Beans are bright and wrinkled with brown spots. Potatoes are deep gold and rattle when shaken.',
      timers: [{ id: 'beans', name: 'Beans', min: { 1: 8, 2: 10, 4: 12 } }, { id: 'shakeBeans', name: 'Bean shake', min: { 1: 4, 2: 5, 4: 6 } }],
      why: 'The chicken fat left in the drawer seasons the beans and helps them brown.',
      wrong: [
        { sign: 'White smoke', fix: 'Pause it. With mitts, tip the food into the large bowl and pour the fat into a heatproof bowl. Put the food back and carry on.' },
        { sign: 'A drawer is more than half full', fix: 'Take some out so air can move. Crisp the rest in the left drawer once the beans are done.' },
        { sign: 'One drawer finishes first', fix: 'Spread that food on a plate, uncovered, and let the other carry on. A done bean no longer squeaks when you bite it.' },
      ],
    },
    {
      id: 'beans-oven', part: 'Beans', hands: 'on', min: { 1: 11, 2: 11, 4: 12 }, method: 'oven',
      text: 'Turn the potatoes. Spread the beans where the chicken was.\nCarry the sheet level, the fat is hot. Roast for {timer:beansOven}.',
      pan: 'sheet', tools: ['tongs', 'mitts', 'trivet'],
      heat: { on: 'oven', setF: 450 },
      cue: 'Beans are wrinkled with brown spots. Potatoes are deep gold and crisp when tapped.',
      timers: [{ id: 'beansOven', name: 'Beans', min: 10 }],
      why: 'The beans brown in the chicken fat, and turning crisps the other side of the potatoes.',
      wrong: [
        { sign: 'Potatoes are already dark brown', fix: 'Move them to a plate, uncovered, and roast the beans alone.' },
        { sign: 'Potatoes stick to the sheet', fix: 'Slide a thin metal spatula under them. If they fight back, wait 2 minutes and try again.' },
        { sign: 'The sheet is full of liquid', fix: 'Leave it flat on the stove and spoon the liquid into a heatproof bowl. Nothing browns in a puddle.' },
      ],
    },

    {
      id: 'dress-fryer', part: 'Beans', hands: 'on', min: 1, method: 'fryer',
      text: {
        1: 'When the Beans timer and Potatoes timer have rung, turn the air fryer off.\nMitts on, set both drawers on trivets. Toss the beans in the large bowl with half the sauce.',
        2: 'When the Beans timer and Potatoes timer have rung, turn the air fryer off.\nMitts on, set both drawers on trivets. Toss the beans in the large bowl with half the sauce.',
        4: 'When the Beans timer rings, turn the air fryer off.\nMitts on, set both drawers on trivets. Toss the beans in the large bowl with half the sauce.',
      },
      tools: ['bowl', 'tongs', 'mitts', 'trivet'],
      why: 'Hot beans soak up sauce. Lemon added too early turns them brown.',
      wrong: [
        { sign: 'Sauce pools under the beans', fix: 'Lift the beans out with tongs and leave the extra behind.' },
        { sign: 'The sauce has separated', fix: 'Stir it hard with a fork for 20 seconds before you pour.' },
      ],
    },
    {
      id: 'dress-oven', part: 'Beans', hands: 'on', min: 1, method: 'oven',
      text: 'When the Beans timer rings, turn the oven off.\nMitts on, set the hot sheet on the stove, burners off. Toss the beans in the large bowl with half the sauce.',
      tools: ['bowl', 'tongs', 'mitts'],
      why: 'Hot beans soak up sauce. Lemon added too early turns them brown.',
      wrong: [
        { sign: 'Sauce pools under the beans', fix: 'Lift the beans out with tongs and leave the extra behind.' },
        { sign: 'The sauce has separated', fix: 'Stir it hard with a fork for 20 seconds before you pour.' },
      ],
    },
    {
      id: 'taste', part: 'Plate', hands: 'on', min: 1, kind: 'taste',
      text: 'Taste one bean and one potato. They should be well salted, and the beans fresh and lemony.',
      why: 'This is the last chance to fix it before it hits the plate.',
      wrong: [
        { sign: 'Flat', fix: 'Sprinkle on a small pinch of salt while they are hot, toss and taste again.' },
        { sign: 'Heavy', fix: 'Squeeze a little lemon over the beans. Keep it off the potatoes, which would go soft.' },
        { sign: 'Dull', fix: 'Toss in some of the parsley you kept, or a little black pepper for heat.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: { 1: 2, 2: 3, 4: 4 }, kind: 'plate',
      text: 'Build the plate while the skin still crackles.',
      tools: ['plate', 'tongs'],
      why: 'Sauce softens crisp skin in a minute or two.',
      wrong: [
        { sign: 'The skin has softened', fix: 'Give the chicken 2 more minutes in a hot drawer or the hot oven, then turn the heat off again and plate it.' },
        { sign: 'The plate looks crowded', fix: 'Take some potatoes off and leave the rim bare. Seconds can wait.' },
        { sign: 'It all looks brown', fix: 'Pull some beans to the front, then add the parsley and the lemon wedge.' },
      ],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 20, kind: 'eat',
      text: 'Sit down and eat while the skin is crisp.\nLeftovers go in the fridge within 2 hours.',
      wrong: [
        { sign: 'The meat looks pink near the bone', fix: 'Color does not tell you. If every thigh read {temp:thighs} or more, it is safe. If you did not check, or one was low, cook it until it reads {temp:thighs}.' },
        { sign: 'It needs something', fix: 'Squeeze the lemon wedge over the beans and the meat. If it still tastes flat, add a small pinch of salt.' },
      ],
    },
    {
      id: 'pack', part: 'Leftovers', hands: 'on', min: { 1: 1, 2: 3, 4: 5 }, kind: 'pack',
      text: 'Put leftovers in the fridge within 2 hours, in shallow boxes.\nKeep sauce and beans apart from the chicken and potatoes.',
      tools: ['container'],
      why: 'Shallow boxes cool fast, which keeps food safe. Wet things make crisp things soggy.',
      wrong: [
        { sign: 'Water drops under the lid', fix: 'Wipe the lid dry and leave it slightly open in the fridge until the food is cold.' },
        { sign: 'It sat out over 2 hours', fix: 'Throw it away. Reheating does not make it safe again.' },
        { sign: 'The boxes are deep', fix: 'Split the food between two so it is no deeper than 2 inches.' },
      ],
    },
    {
      id: 'label', part: 'Leftovers', hands: 'on', min: 1, kind: 'pack',
      text: 'Label each box: eat by {day:3}.\nReheat the chicken to {temp:leftovers}.',
      why: 'You cannot see or smell the germs that make leftovers unsafe. Four days is the limit.',
      wrong: [
        { sign: 'Nothing to write on the box with', fix: 'Use tape and a pen, or set a reminder on your phone.' },
        { sign: 'You will not finish it in 3 days', fix: 'Freeze it today. The meat keeps well, but the potatoes will be softer.' },
      ],
    },
  ],
  plating: [
    'Potatoes left of center, in a pile.',
    'Beans beside them, lined up.',
    'Chicken leaning on both, skin up.',
    'Sauce around it, not on the skin.',
    'Parsley on top, lemon at the edge.',
  ],
  reheat: [
    'Air fryer: set the left drawer to {set:380}. Put the cold chicken in, skin side up, for 10 to 12 minutes.',
    'Set the right drawer to {set:400}. Add the potatoes for the last 5 to 6 minutes, and shake them once.',
    'Oven: empty it first, then heat it to {set:425} for 20 minutes. Put the chicken, skin side up, and the potatoes on a baking sheet for 15 to 20 minutes.',
    'Either way, probe the thickest part of the chicken. It must reach {temp:leftovers}. If it is low, give it 3 more minutes, wash the probe and check again.',
    'Beans are good cold, straight from the box. For hot beans, add them to the potatoes for the last 3 to 5 minutes, until steaming.',
    'Add something fresh that day: a squeeze of lemon and chopped parsley over the beans and potatoes, not the skin.',
  ],
  sources: [
    { name: "America's Test Kitchen: Air-Fryer Roasted Chicken Thighs with Old Bay Seasoning", url: 'https://www.americastestkitchen.com/recipes/16820-air-fryer-roasted-chicken-thighs-with-old-bay-seasoning' },
    { name: "America's Test Kitchen: Air-Fryer Roasted Chicken Thighs with Potatoes and Mesclun Salad", url: 'https://www.americastestkitchen.com/recipes/14728-air-fryer-roasted-chicken-thighs-with-potatoes-and-mesclun-salad' },
    { name: "America's Test Kitchen: Air-Fryer Roasted Potatoes with Parsley, Lemon, and Garlic", url: 'https://www.americastestkitchen.com/recipes/14769-air-fryer-roasted-potatoes-with-parsley-lemon-and-garlic' },
    { name: "America's Test Kitchen: Chili-Spiced Chicken Thighs and Potatoes", url: 'https://www.americastestkitchen.com/recipes/15859-chili-spiced-chicken-thighs-and-potatoes' },
    { name: "America's Test Kitchen: Oven-Roasted Chicken Thighs", url: 'https://www.americastestkitchen.com/recipes/6832-oven-roasted-chicken-thighs' },
    { name: 'Ninja Foodi 2-Basket Air Fryer: Quick Start Guide cooking chart', url: 'https://manuals.plus/m/2db8513a05d95402d02eb4e1fc1956c6b09cdd5b9b712948aa19e753abe5d0c0' },
    { name: 'RecipeTin Eats: The Best Crispy Roast Potatoes', url: 'https://www.recipetineats.com/truly-crunchy-roast-potatoes/' },
    { name: 'RecipeTin Eats: Crispy Herb Baked Chicken', url: 'https://www.recipetineats.com/crispy-baked-chicken-with-gravy/' },
    { name: 'Well Plated: Air Fryer Green Beans', url: 'https://www.wellplated.com/air-fryer-green-beans/' },
    { name: 'USDA FSIS: Air Fryers and Food Safety', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/air-fryers-and-food-safety' },
    { name: 'USDA FSIS: Chicken from Farm to Table', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/chicken-farm-table' },
    { name: 'FoodSafety.gov: Safe Minimum Internal Temperatures', url: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures' },
  ],
} satisfies Recipe;
