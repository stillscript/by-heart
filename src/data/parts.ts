import type { Step } from './types.ts';

/** Steps several dishes share word for word, so they are learned once. */

/** Plain rice next to something else in the skillet: 65 g dry a portion, 130 g for 2, 260 g for 4. */
export const riceStart: Step = {
  id: 'rice-start', part: 'Rice', hands: 'on', min: { 1: 4, 2: 5, 4: 7 },
  short: {
    1: 'Rice and 130 g water, center burner, medium, until it bubbles.',
    2: 'Rice and 215 g water, center burner, medium, until it bubbles.',
    4: 'Rice and 415 g water, center burner, medium, until it bubbles.',
  },
  text: {
    1: 'Weigh the rice into the saucepan. Add 130 g of cold water.\nSet it on the center burner, medium, no lid, until it bubbles all over.',
    2: 'Weigh the rice into the saucepan. Add 215 g of cold water.\nSet it on the center burner, medium, no lid, until it bubbles all over.',
    4: 'Weigh the rice into the saucepan. Add 415 g of cold water.\nSet it on the center burner, medium, no lid, until it bubbles all over.',
  },
  pan: 'saucepan', tools: ['scale'],
  heat: { on: 'burner', burner: 'center', level: 'medium', flame: 'Flames reaching almost to the edge of the saucepan' },
  cue: 'Bubbles break across the whole top, not only at the edge.',
  uses: [{ ing: 'jasmineRice', g: { 1: 65, 2: 130, 4: 260 } }],
  why: 'Weighed water is the whole trick. Too much makes mush, and you cannot take it back out.',
  wrong: [
    { sign: 'It foams up', fix: 'Lift the pan off the flame for a few seconds and stir once.' },
    { sign: 'It has boiled for a few minutes already', fix: 'Add 2 spoonfuls of water and go straight to the next step.' },
  ],
};

export const riceLow: Step = {
  id: 'rice-low', part: 'Rice', hands: 'on', min: 1,
  short: 'Stir once. Lid on, low, {timer:rice}. Do not lift the lid.',
  text: 'Stir the rice once. Put the lid on and turn the center burner to low.\nCook for {timer:rice}. Do not lift the lid.',
  pan: 'saucepan', tools: ['woodenSpoon'],
  heat: { on: 'burner', burner: 'center', level: 'low', flame: 'The smallest flame that stays lit' },
  cue: 'A faint bubbling under the lid, and a thin line of steam.',
  timers: [{ id: 'rice', name: 'Rice', min: { 1: 12, 2: 12, 4: 14 } }],
  why: 'The steam under the lid cooks the top of the rice. Each peek lets it out.',
  wrong: [
    { sign: 'It boils over', fix: 'The flame is too high. Turn it down and set the lid slightly open for 30 seconds.' },
    { sign: 'The saucepan has no lid', fix: 'Press foil tightly over the rim, with mitts on.' },
  ],
};

export const riceOff: Step = {
  id: 'rice-off', part: 'Rice', hands: 'on', min: 1,
  short: 'When the Rice timer rings: center burner off. Lid stays on for {timer:rest}. Carry on until then.',
  text: 'Rice timer rings: turn the center burner off. If it rings earlier or later, do it then.\nLeave the lid on for {timer:rest}. Carry on with the rest of dinner.',
  timers: [{ id: 'rest', name: 'Rest rice', min: 10 }],
  why: 'Resting lets the water spread evenly, so the bottom is not wet and the top is not hard.',
  wrong: [{ sign: 'The rice smells burnt', fix: 'Turn it off now and do not scrape the bottom. The rest is fine to eat.' }],
};

const fluff: Pick<Step, 'part' | 'hands' | 'why'> = { part: 'Rice', hands: 'on', why: 'Warm rice grows bacteria that reheating does not kill. Spread thin, it cools fast.' };
const wet = { sign: 'Still wet or a little hard', fix: 'Lid back on, lowest flame for 3 minutes, then burner off for 5.' };
/** Loosens the rice, and boxes what is not for tonight before it sits out. `season` and `brief` are an extra line, such as lime. */
export const riceFluff = (season = '', brief = ''): Step[] => [
  {
    ...fluff, id: 'fluff-one', servings: [1], min: 1, why: 'A fork separates the grains. A spoon mashes them.',
    short: `Rest rice timer: fluff with a fork.${brief}`,
    text: `Rest rice timer rings: loosen the rice with a fork, from the edge to the middle.${season}`,
    wrong: [wet],
  },
  {
    ...fluff, id: 'fluff', servings: [2, 4], min: { 1: 1, 2: 2, 4: 3 }, tools: ['container'],
    short: `Rest rice timer: fluff.${brief} Box the spare rice 1 inch deep, lids off. Fridge in {timer:chill}.`,
    text: `Rest rice timer rings: loosen the rice with a fork.${season}\nSpread the spare rice in shallow boxes, lids off. In the fridge in {timer:chill}.`,
    timers: [{ id: 'chill', name: 'Chill rice', min: 20 }],
    wrong: [wet, { sign: 'Everyone is eating tonight', fix: 'Skip the boxes. Any rice left on the table still goes in the fridge when the timer rings.' }],
  },
];

/** Dinner, with the rice kept in mind. */
export const eatWithRice = (line: string, wrong: Step['wrong']): Step => ({
  id: 'eat', part: 'Dinner', hands: 'off', min: 20, kind: 'eat',
  short: { 1: 'Eat.', 2: 'Eat. Chill rice timer: spare rice in the fridge.', 4: 'Eat. Chill rice timer: spare rice in the fridge.' },
  text: {
    1: `Sit down and eat.\n${line}`,
    2: `Sit down and eat. ${line}\nIf the Chill rice timer rings, put any spare rice in the fridge.`,
    4: `Sit down and eat. ${line}\nIf the Chill rice timer rings, put any spare rice in the fridge.`,
  },
  wrong,
});

export const packRice: Step = {
  id: 'pack-rice', part: 'Leftovers', hands: 'on', min: 1, kind: 'pack', servings: [2, 4],
  short: 'Chill rice timer or sooner: spare rice in the fridge, lid slightly open.',
  text: 'Put any spare rice in the fridge now, or as soon as the Chill rice timer rings.\nRest the lid on top, slightly open, and close it once the rice is cold.',
  tools: ['container'],
  why: 'Rice has a shorter limit than other food, so it goes first.',
  wrong: [
    { sign: 'It sat out longer than an hour', fix: 'Throw it away. Reheating does not make it safe. Fresh rice takes 25 minutes.' },
    { sign: 'No rice is left', fix: 'Skip this one.' },
  ],
};

export const packUp = (food: string, apart: string): Step => ({
  id: 'pack', part: 'Leftovers', hands: 'on', min: { 1: 1, 2: 2, 4: 4 }, kind: 'pack',
  short: `${food} in shallow boxes. Fridge within 2 hours.`,
  text: `Put the ${food.toLowerCase()} in shallow boxes, one portion each.\nGet it in the fridge within 2 hours. ${apart}`,
  tools: ['container'],
  why: 'Shallow food cools fast, which keeps it safe.',
  wrong: [
    { sign: 'The food is deeper than 2 inches', fix: 'Split it between two boxes. Deep food stays warm in the middle for hours.' },
    { sign: 'Nothing is left', fix: 'Skip this one.' },
  ],
});

export const label = (days: 2 | 3): Step => ({
  id: 'label', part: 'Leftovers', hands: 'on', min: 1, kind: 'pack',
  short: `Label: eat by {day:${days}}. Reheat to {temp:leftovers}.`,
  text: `Label each box: eat by {day:${days}}.\nReheat everything to {temp:leftovers}, and only what you will eat.`,
  why: days === 2 ? 'This chicken was cooked before you bought it, so it gets one day less.' : 'You cannot see or smell the germs that make leftovers unsafe. Four days is the limit.',
  wrong: [
    { sign: 'You will not finish it by then', fix: 'Freeze a portion today, once it is cold.' },
    { sign: 'Nothing to write on the box with', fix: 'Use tape and a pen, or set a reminder on your phone.' },
  ],
});

/** After raw beef or sausage. */
export const washMeat = (meat: string): Step => ({
  id: 'wash', part: 'Clean up', hands: 'on', min: 2, kind: 'wash',
  short: `Trash the wrapper. Hot soapy wash: all raw ${meat} touched. Wipe counter, faucet, knobs, phone. Hands last.`,
  text: `Trash the wrapper. Wash everything the raw ${meat} touched, hot and soapy.\nDisinfecting wipe: counter, faucet, stove knobs, phone. Wash your hands last, 20 seconds.`,
  why: 'Hands go last because they touch everything else.',
  wrong: [{ sign: `You touched the raw ${meat} again`, fix: 'Wash your hands again for 20 seconds before you touch anything else.' }],
});

