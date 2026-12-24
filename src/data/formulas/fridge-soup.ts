import type { IngredientId } from '../ingredients.ts';
import type { Formula, Heat, Picks, Step, Use } from '../types.ts';

interface Veg { name: string; g: number; cut: string; prep: string; /** Minutes it needs in the broth. */ left: 12 | 5; note?: string }
const VEG = {
  carrot: { name: 'carrots', g: 140, cut: '¼ inch coins', prep: 'Peel the carrots, slice into ¼ inch coins.', left: 12 },
  zucchini: { name: 'zucchini', g: 180, cut: '½ inch cubes', prep: 'Cut the zucchini into ½ inch cubes.', left: 5 },
  cabbage: { name: 'cabbage', g: 160, cut: '1 inch squares', prep: 'Cut the cabbage into 1 inch squares.', left: 12, note: 'Goes sweet and silky.' },
  redPepper: { name: 'pepper', g: 160, cut: '½ inch squares', prep: 'Cut the pepper into ½ inch squares.', left: 12 },
  mushrooms: { name: 'mushrooms', g: 170, cut: '¼ inch slices', prep: 'Slice the mushrooms ¼ inch thick.', left: 12 },
  broccoli: { name: 'broccoli', g: 160, cut: '1 inch florets', prep: 'Cut the broccoli into 1 inch florets.', left: 5, note: 'Goes in late, or it turns gray.' },
  cherryTomatoes: { name: 'tomatoes', g: 150, cut: 'halved', prep: 'Cut the tomatoes in half.', left: 5 },
  celery: { name: 'celery', g: 120, cut: '¼ inch slices', prep: 'Slice the celery ¼ inch thick.', left: 12 },
  cauliflower: { name: 'cauliflower', g: 160, cut: '1 inch florets', prep: 'Cut the cauliflower into 1 inch florets.', left: 12 },
  greenBeans: { name: 'green beans', g: 150, cut: '1 inch lengths', prep: 'Cut the green beans into 1 inch lengths.', left: 12 },
  sweetPotato: { name: 'sweet potato', g: 160, cut: '½ inch cubes', prep: 'Cut the sweet potato into ½ inch cubes.', left: 12, note: 'Thickens the broth.' },
  yukonGold: { name: 'potatoes', g: 170, cut: '½ inch cubes', prep: 'Cut the potatoes into ½ inch cubes.', left: 12, note: 'Thickens the broth.' },
  corn: { name: 'corn', g: 100, cut: 'straight from the freezer', prep: 'Keep the corn frozen.', left: 5 },
  peas: { name: 'peas', g: 100, cut: 'straight from the freezer', prep: 'Keep the peas frozen.', left: 5 },
} satisfies Partial<Record<IngredientId, Veg>>;

interface Body { name: string; g: number; cut: string; left: 25 | 15 | 12 | 5; /** Water on top of the broth. */ water: { 1: string; 2: string }; grown: number; prep: string; ready: string }
const BODY = {
  whiteBeans: { name: 'beans', g: 125, cut: 'drained and rinsed', left: 12, water: { 1: '1¼ cups', 2: '2 cups' }, grown: 125, prep: 'Drain and rinse the beans.', ready: 'the beans creamy' },
  chickpeas: { name: 'chickpeas', g: 125, cut: 'drained and rinsed', left: 12, water: { 1: '1¼ cups', 2: '2 cups' }, grown: 125, prep: 'Drain and rinse the chickpeas.', ready: 'the chickpeas tender' },
  lentils: { name: 'lentils', g: 65, cut: 'rinsed', left: 25, water: { 1: '2 cups', 2: '3 cups' }, grown: 150, prep: 'Rinse the lentils in the colander and pick out any stones.', ready: 'the lentils soft right through' },
  quinoa: { name: 'quinoa', g: 50, cut: 'weighed', left: 15, water: { 1: '1½ cups', 2: '2½ cups' }, grown: 140, prep: 'Weigh the quinoa.', ready: 'the quinoa soft, with little white rings' },
  cookedRice: { name: 'rice', g: 130, cut: 'cold, broken up', left: 5, water: { 1: '1¼ cups', 2: '2 cups' }, grown: 140, prep: 'Break up the cold rice.', ready: 'the rice hot and loose' },
} satisfies Partial<Record<IngredientId, Body>>;

const GREENS = {
  kale: { name: 'kale', g: 60, cut: 'ribbons, no stems', prep: 'Pull out the kale stems and slice the leaves into ribbons.', simmer: true },
  spinach: { name: 'spinach', g: 60, cut: 'whole leaves', prep: 'Rinse the spinach.', simmer: false },
  arugula: { name: 'arugula', g: 40, cut: 'whole leaves', prep: 'Rinse the arugula.', simmer: false },
};
const FLAVOR = {
  oregano: { name: 'oregano', g: 1, cut: undefined, prep: '' },
  cumin: { name: 'cumin', g: 2.1, cut: undefined, prep: '' },
  smokedPaprika: { name: 'paprika', g: 2.3, cut: undefined, prep: '' },
  thyme: { name: 'thyme', g: 2, cut: 'leaves pulled off the stems', prep: ' Pull the thyme leaves off the stems.' },
  rosemary: { name: 'rosemary', g: 1.5, cut: 'leaves finely chopped', prep: ' Chop the rosemary leaves very finely.' },
};
const ACID: Record<'lemon' | 'sherryVinegar' | 'lime', { name: string; more: string; use: Use }> = {
  lemon: { name: 'the lemon juice', more: 'lemon', use: { ing: 'lemon', g: 60, cut: 'half squeezed for each bowl', eaten: 0.35 } },
  sherryVinegar: { name: 'the vinegar', more: 'vinegar', use: { ing: 'sherryVinegar', g: 5 } },
  lime: { name: 'the lime juice', more: 'lime', use: { ing: 'lime', g: 35, cut: 'half squeezed for each bowl', eaten: 0.35 } },
};
const HERB = { parsley: ['parsley', 'chopped'], dill: ['dill', 'chopped'], basil: ['basil', 'torn'], cilantro: ['cilantro', 'chopped'], scallion: ['scallions', 'thinly sliced'] } as const;

const join = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const pick = <T extends string>(picks: Picks, slot: string, first: T) => (picks[slot]?.length ? picks[slot] : [first]) as [T, ...T[]];
const by = (g: number) => ({ 1: g, 2: g * 2 });
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const heat = (level: 'medium' | 'medium-low', flame: string): Heat => ({ on: 'burner', burner: 'front-left', level, flame });
const MEDIUM = heat('medium', 'Flames about halfway across the bottom of the pot');
const SIMMER = heat('medium-low', 'Small flames, enough to keep a few bubbles going');

function make(picks: Picks) {
  const ids = pick<keyof typeof VEG>(picks, 'vegetables', 'carrot');
  const bid = pick<keyof typeof BODY>(picks, 'body', 'whiteBeans')[0];
  const body: Body = BODY[bid];
  const share = [1, 0.55, 0.4][ids.length - 1];
  const veg = ids.map(ing => ({ ing, ...(VEG[ing] as Veg) })).map(v => ({ ...v, g: Math.round((v.g * share) / 5) * 5, left: bid === 'quinoa' && v.left === 12 ? 15 : v.left }));
  const gid = pick<keyof typeof GREENS>(picks, 'greens', 'kale')[0];
  const greens = GREENS[gid];
  const fid = pick<keyof typeof FLAVOR>(picks, 'flavor', 'oregano')[0];
  const flavor = FLAVOR[fid];
  const acid = ACID[pick<keyof typeof ACID>(picks, 'acid', 'lemon')[0]];
  const hid = pick<keyof typeof HERB>(picks, 'herb', 'parsley')[0];
  const [herb, herbCut] = HERB[hid];

  // Everything goes in counting back from the end, so each timer that rings means the next thing goes in.
  const items: { name: string; left: number }[] = [body, ...veg, ...(greens.simmer ? [{ name: greens.name, left: 5 }] : [])];
  const waves = [...new Set(items.map(i => i.left))].sort((a, b) => b - a).map(left => ({ left, names: items.filter(i => i.left === left).map(i => i.name) }));
  const timerNames = [['Simmer'], ['First simmer', 'Last simmer'], ['First simmer', 'Second simmer', 'Last simmer']][waves.length - 1];
  const timer = (i: number) => ({ id: `simmer${i + 1}`, name: timerNames[i], min: waves[i].left - (waves[i + 1]?.left ?? 0) });
  const lastRing = `${timerNames.at(-1)} timer`;
  const lastMin = waves.at(-1)!.left;
  const bowl = 480 + body.grown + veg.reduce((t, v) => t + v.g, 0) * 0.9 + greens.g + 90;
  const rice = bid === 'cookedRice';

  const steps: Step[] = [
    {
      id: 'onion', part: 'Base', hands: 'on', min: { 1: 3, 2: 4 }, tools: ['board', 'chefKnife'],
      short: `Chop the onion into ½ inch pieces. Slice the garlic.${flavor.prep && ` ${fid === 'thyme' ? 'Strip' : 'Chop'} the ${flavor.name}.`}`,
      text: `Peel the onion and chop it into ½ inch pieces.\nPeel the garlic and slice it thin.${flavor.prep}`,
      uses: [{ ing: 'onion', g: by(100), cut: '½ inch pieces' }, { ing: 'garlic', g: by(7.5), cut: 'thinly sliced' }, { ing: fid, g: by(flavor.g), ...(flavor.cut ? { cut: flavor.cut } : {}) }],
      wrong: [
        { sign: 'Your eyes sting', fix: 'Step back for a moment. Leave the root end on until last, it stings the least that way.' },
        { sign: 'The onion slides apart', fix: 'Cut it in half through the root and work with the flat side down.' },
      ],
    },
    {
      id: 'sweat', part: 'Base', hands: 'on', min: 1, pan: 'enamelPot', tools: ['woodenSpoon'],
      short: 'Pot, front-left, medium. Oil, onion, salt, {timer:onion}.',
      text: 'Put the pot on the front-left burner. Add the oil, onion and salt for {timer:onion}.\nStir it every 2 minutes while you cut the rest.',
      heat: MEDIUM, cue: 'A soft, steady sizzle. The onion turns clear, then gold at the edges.',
      uses: [{ ing: 'oliveOil', g: by(9) }, { ing: 'kosherSalt', g: by(0.35) }], timers: [{ id: 'onion', name: 'Onion', min: 7 }],
      why: 'Slow onion is where plain vegetable soup gets its sweetness.',
      wrong: [
        { sign: 'It browns within a minute', fix: 'Turn it down and add a spoonful of water. A thin pot runs hot.' },
        { sign: 'It smells burned', fix: 'Tip it out, wipe the pot and start again. Burned onion makes the whole soup bitter.' },
      ],
    },
    {
      id: 'cut', part: 'Vegetables', hands: 'on', min: { 1: 2 + veg.length, 2: 3 + veg.length }, tools: ['board', 'chefKnife'],
      short: `Get the ${join(veg.map(v => v.name))} ready. Stir the onion.`,
      text: `${veg.map(v => v.prep).join(' ')}\nStir the onion.`,
      uses: veg.map(v => ({ ing: v.ing, g: by(v.g), cut: v.cut })),
      why: 'Pieces that fit on a spoon cook fast and are easier to eat.',
      wrong: [
        { sign: 'Pieces are different sizes', fix: 'Cut the big ones again so they finish together.' },
        { sign: 'The Onion timer rings before you finish', fix: 'Turn the pot down to low. The onion only gets sweeter.' },
      ],
    },
    {
      id: 'fill', part: 'Vegetables', hands: 'on', min: 2, tools: ['colander', 'scale', ...(['whiteBeans', 'chickpeas'].includes(bid) ? ['canOpener' as const] : [])],
      short: `Get the ${body.name} and ${greens.name} ready.`, text: `${body.prep}\n${greens.prep}`,
      uses: [{ ing: bid, g: by(body.g), cut: body.cut }, { ing: gid, g: by(greens.g), cut: greens.cut }],
      wrong: [rice ? { sign: 'The rice is over 3 days old, or sat out warm for more than an hour', fix: 'Throw it away. It can hold a poison that heat does not remove. Use beans instead.' } : { sign: 'You have some left over', fix: 'Put opened beans or greens in a box in the fridge and use them within 3 days.' }],
    },
    {
      id: 'bloom', part: 'Base', hands: 'on', min: 1, pan: 'enamelPot', tools: ['woodenSpoon', 'spoons'],
      short: `Onion timer: garlic, ${flavor.name} and tomato paste in. Stir 1 minute.`,
      text: `Onion timer rings: add the garlic, ${flavor.name} and tomato paste.\nStir for 1 minute, until the paste turns from bright red to brick red.`,
      heat: MEDIUM, cue: 'It smells strong and sweet, and the paste starts to stick.',
      uses: [{ ing: 'tomatoPaste', g: by(11) }],
      why: 'Oil and heat pull out flavor that water never would.',
      wrong: [
        { sign: 'It sticks and darkens fast', fix: 'Pour in a splash of the broth now and scrape the bottom.' },
        { sign: 'The onion is still white and crunchy', fix: 'Give it 3 more minutes before the garlic goes in.' },
      ],
    },
    {
      id: 'simmer-1', part: 'Soup', hands: waves[0].left > 15 ? 'off' : 'on', min: 6 + (waves.length > 1 ? timer(0).min : 0), pan: 'enamelPot', tools: ['woodenSpoon'],
      short: { 1: `Broth, ${body.water[1]} water, ${join(waves[0].names)}. Boil, turn down, {timer:simmer1}.`, 2: `Broth, ${body.water[2]} water, ${join(waves[0].names)}. Boil, turn down, {timer:simmer1}.` },
      text: {
        1: `Add the broth, ${body.water[1]} of water and the ${join(waves[0].names)}. Turn it up until it boils.\nThen turn it down and simmer for {timer:simmer1}.`,
        2: `Add the broth, ${body.water[2]} of water and the ${join(waves[0].names)}. Turn it up until it boils.\nThen turn it down and simmer for {timer:simmer1}.`,
      },
      heat: heat('medium-low', 'High until it boils, then small flames'), cue: 'A simmer is a few lazy bubbles at a time, not a rolling boil.',
      uses: [{ ing: 'stock', g: by(200) }], timers: [timer(0)],
      why: 'A gentle simmer keeps the pieces whole and the broth clear.',
      wrong: [
        { sign: 'It is boiling hard', fix: 'Turn it down. If the smallest flame is too much, move the pot half off the burner.' },
        { sign: 'The vegetables stick out of the liquid', fix: 'Add hot water until they are just covered.' },
      ],
    },
    ...waves.slice(1).map((w, k): Step => ({
      id: `simmer-${k + 2}`, part: 'Soup', hands: 'on', min: 1 + (k + 2 < waves.length ? timer(k + 1).min : 0), pan: 'enamelPot', tools: ['woodenSpoon'],
      short: `${timerNames[k]} timer: ${join(w.names)} in. {timer:simmer${k + 2}}.`,
      text: `${timerNames[k]} timer rings: stir in the ${join(w.names)}.\nLet it come back to a simmer for {timer:simmer${k + 2}}.`,
      heat: SIMMER, cue: 'The bubbles stop, then start again within a minute.', timers: [timer(k + 1)],
      why: 'Quick things go in late, so nothing turns to mush.',
      wrong: [
        { sign: 'What is in there is still hard', fix: 'Give it 5 more minutes before you add the next thing.' },
        { sign: 'It is getting thick', fix: 'Add hot water, half a cup at a time.' },
      ],
    })),
    ...(rice ? [{
      id: 'check', part: 'Soup', hands: 'on', min: Math.max(1, lastMin - 1), pan: 'enamelPot', tools: ['thermometer'],
      short: `${lastRing}: probe for {temp:leftovers}. Low? 2 more minutes.`,
      text: `${lastRing} rings: stir, then probe the middle of the soup for {temp:leftovers}.\nLow? Simmer 2 more minutes, stir and check again.`,
      heat: SIMMER, cue: 'Bubbling all over, not only at the edge.', check: { temp: 'leftovers', probe: 'Hold the tip in the middle of the soup, not against the pot.' },
      why: 'Cold rice drops the heat of the whole pot, so it needs checking.',
      wrong: [{ sign: 'The number keeps moving', fix: 'Stir and wait until it settles.' }, { sign: 'The rice drank the broth', fix: 'Add half a cup of hot water and bring it back to a simmer.' }],
    } satisfies Step] : []),
    {
      id: 'taste-broth', part: 'Soup', hands: 'on', min: rice ? 1 : Math.max(1, lastMin - 1), kind: 'taste',
      short: 'Taste the broth. Savory, a bit under-salted. Grate the Parmesan.',
      text: `Let a spoonful of broth cool, then taste it. It should be savory, but a little plain.\nGrate the Parmesan and ${hid === 'basil' ? 'tear' : hid === 'scallion' ? 'slice' : 'chop'} the ${herb} while it simmers.`,
      tools: ['zester', 'board', 'chefKnife'],
      why: 'Parmesan and acid come at the end, and both make it taste saltier.',
      wrong: [
        { sign: 'It tastes of almost nothing', fix: 'Add a small pinch of salt, wait a minute and taste again.' },
        { sign: 'It tastes salty already', fix: 'Add half a cup of water, and go easy on the Parmesan.' },
      ],
    },
    {
      id: 'finish', part: 'Finish', hands: 'on', min: 1, tools: ['woodenSpoon'],
      short: `${rice ? 'Burner' : `${lastRing}: burner`} off. ${greens.simmer ? '' : `${cap(greens.name)}, `}${greens.simmer ? cap(acid.name.slice(4)) : acid.name.slice(4)} and half the Parmesan in.`,
      text: `${rice ? 'Turn' : `${lastRing} rings: check for a soft bite, then turn`} the burner off.\nStir in ${greens.simmer ? '' : `the ${greens.name}, `}${acid.name} and half the Parmesan.`,
      uses: [{ ...acid.use, g: by(acid.use.g as number) }, { ing: 'parmesan', g: by(15), cut: 'finely grated' }],
      why: 'Acid tastes brightest when it has not been boiled.',
      wrong: [
        { sign: 'The biggest piece is still hard', fix: 'Burner back on for 5 more minutes, before the acid goes in.' },
        { sign: 'It looks thin', fix: ['whiteBeans', 'chickpeas'].includes(bid) ? 'Crush a few spoonfuls against the side of the pot with the spoon and stir them in.' : 'Leave it 5 minutes with the lid off. It thickens as it stands.' },
      ],
    },
    {
      id: 'taste', part: 'Finish', hands: 'on', min: 1, kind: 'taste',
      short: `Taste. ${cap(body.ready)}, broth savory and bright. Fix it.`,
      text: `Taste a full spoonful. You want ${body.ready}, and a broth that is savory with a bright edge.`,
      why: 'Soup changes most in the last minute, so do not skip this.',
      wrong: [
        { sign: 'Flat', fix: 'Add a small pinch of salt. If it is still flat, add another squeeze or splash of acid.' },
        { sign: 'Too sharp', fix: 'Stir in more Parmesan or a pinch of sugar.' },
        { sign: 'Dull', fix: 'Add the fresh herbs now and a little black pepper.' },
      ],
    },
    {
      id: 'plate', part: 'Plate', hands: 'on', min: 1, kind: 'plate', tools: ['ladle'],
      short: 'Ladle. Oil, Parmesan, herbs. Bread beside it.',
      text: `Ladle it into a bowl. Finish with a thread of oil, the rest of the Parmesan and the ${herb}. Bread on the side.`,
      uses: [{ ing: 'oliveOil', g: by(4.5) }, { ing: hid, g: by(hid === 'scallion' ? 15 : 7.5), cut: herbCut }, { ing: 'crustyBread', g: by(40) }],
      why: 'Raw oil and herbs on top smell stronger than anything cooked in.',
      wrong: [{ sign: 'Everything sank', fix: 'Lift some vegetables to the top with the ladle before the oil goes on.' }],
    },
    {
      id: 'eat', part: 'Dinner', hands: 'off', min: 15, kind: 'eat',
      short: rice ? 'Eat. Do not save it, this rice was reheated once.' : 'Eat. Leftovers in the fridge within 2 hours.',
      text: rice ? 'Sit down and eat.\nFinish it tonight. This rice was already stored and reheated once, so do not save it again.' : 'Sit down and eat.\nLeftovers go in shallow boxes, in the fridge within 2 hours. Eat by {day:3}, reheated to {temp:leftovers}.',
      wrong: [{ sign: 'It needs something', fix: `Add a little more ${acid.more}, or a spoon of chili crisp.` }],
    },
  ];
  return { steps, cookedG: by(Math.round(bowl / 5) * 5) };
}

export default {
  id: 'fridge-soup',
  name: "Soup from What's Left",
  line: 'An onion, whatever vegetables are fading, something filling, and a sharp finish.',
  tag: 'F',
  level: 1,
  skills: ['Softening onion slowly', 'Adding things in the right order', 'Finishing with acid'],
  lunch: true,
  tested: false,
  methods: ['stove'],
  serves: [1, 2],
  scaleNote: { stove: { 1: 'One very big bowl.', 2: 'Two very big bowls from the same pot.' } },
  works: 'Every good vegetable soup starts with onion cooked slowly in oil, because that is where the flavor comes from. Then things go in by how long they need, slowest first, so they all finish together. Cheese and something sharp at the end do the work of a long-simmered stock.',
  slots: [
    { id: 'vegetables', label: 'Vegetables', max: 3, options: Object.entries(VEG).map(([ing, v]: [string, Veg]) => ({ ing: ing as IngredientId, note: v.note })) },
    { id: 'body', label: 'Something filling', options: [{ ing: 'whiteBeans', note: 'Creamy. Crush a few to thicken the broth.' }, { ing: 'chickpeas' }, { ing: 'lentils', note: 'The most filling. Adds about 15 minutes.' }, { ing: 'quinoa', note: 'Light. Less protein than beans.' }, { ing: 'cookedRice', note: 'Leftover, up to 3 days old. Less protein than beans.' }] },
    { id: 'greens', label: 'Greens', options: [{ ing: 'kale' }, { ing: 'spinach', note: 'Goes in with the burner off.' }, { ing: 'arugula', note: 'Peppery. Goes in with the burner off.' }] },
    { id: 'flavor', label: 'Flavor', options: [{ ing: 'oregano' }, { ing: 'cumin', note: 'Best with lentils or chickpeas.' }, { ing: 'smokedPaprika', note: 'Smoky. Good with potatoes and cabbage.' }, { ing: 'thyme' }, { ing: 'rosemary', note: 'Strong. Best with white beans.' }] },
    { id: 'acid', label: 'Sharp finish', options: [{ ing: 'lemon' }, { ing: 'sherryVinegar' }, { ing: 'lime', note: 'Best with cumin.' }] },
    { id: 'herb', label: 'Herb on top', options: [{ ing: 'parsley' }, { ing: 'dill' }, { ing: 'basil' }, { ing: 'cilantro', note: 'Best with cumin and lime.' }, { ing: 'scallion' }] },
  ],
  make,
  plating: ['A wide bowl, not quite full.', 'A few whole vegetables lifted above the broth.', 'A thin thread of oil in a circle.', 'Parmesan, then herbs in the middle. Bread on the rim.'],
  reheat: ['Bring it to a simmer in a pot until the middle reaches {temp:leftovers}. Add a splash of water, it thickens overnight.', 'Add fresh lemon or vinegar and herbs that day.'],
  // Read as search extracts. The pages themselves could not be opened from where this was written.
  sources: [
    { name: "Food Network: Grandma's Kitchen Sink Soup", url: 'https://www.foodnetwork.com/recipes/food-network-kitchen/grandmas-kitchen-sink-soup-3538786' },
    { name: 'Zero Waste Chef: How to Cook Use What You Have, No Shop, No Waste Soup', url: 'https://zerowastechef.com/2020/10/14/soup/' },
    { name: 'NDSU Extension: Hearty Lentil Soup', url: 'https://www.ndsu.edu/agriculture/node/8881' },
    { name: 'Inspired Taste: Lemon Turmeric Lentil Soup', url: 'https://inspiredtaste.net/40400/lentil-soup' },
  ],
} satisfies Formula;
