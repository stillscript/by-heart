export type Store = 'Costco' | "Trader Joe's" | 'Food Lion';

/** Brands differ a lot by volume, so spoon amounts of salt come from the one you use. */
export const salts = {
  diamond: { name: 'Diamond Crystal', tsp: 2.8 },
  morton: { name: 'Morton', tsp: 4.8 },
  table: { name: 'Table salt', tsp: 6 },
};
export type Salt = keyof typeof salts;

/** In the order a shop is walked. */
export const sections = ['Produce', 'Bakery', 'Meat & fish', 'Dairy & eggs', 'Pantry', 'Spices', 'Frozen'] as const;
export type Section = (typeof sections)[number];

export interface Ingredient {
  name: string;
  store: Store;
  section: Section;
  /** A staple lasts for many meals. Fresh things, and cans, are used up by the meal they were bought for. */
  kind: 'staple' | 'fresh';
  /** Grams in one teaspoon, for anything measured by spoon. */
  tsp?: number;
  /** Grams in one whole item, with its singular and plural. */
  each?: [number, string, string];
  /** The same for how a shop sells it, when that is a bunch or a pack instead. */
  buy?: [number, string, string];
  /** Days it keeps raw in the fridge. After that it has to be frozen. */
  keep?: number;
  /** Days it takes to thaw in the fridge. */
  thaw?: number;
  /** What to use instead, and how the dish changes. */
  swap?: string;
  /** USDA food number (Standard Reference 28), or the label it came from. */
  usda: string;
  /** Per 100 g of the part you eat, raw unless the name says cooked, in the order of `nutrients`. Unknown is null, never 0. */
  n: (number | null)[];
}

/** What each number in `n` is: grams, except kcal and sodium in milligrams. */
export const nutrients = ['kcal', 'p', 'c', 'f', 'fiber', 'sugar', 'addedSugar', 'satFat', 'sodium'] as const;
export type Nutrition = Record<(typeof nutrients)[number], number | null>;

const list = {
  chickenThighs: { name: 'Chicken thighs, bone in and skin on', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [225, 'large thigh', 'large thighs'], keep: 2, thaw: 1, usda: '05091', n: [221, 16.52, 0.25, 16.61, 0, 0, 0, 4.52, 81], swap: 'Thighs under 170 g finish 4 to 6 minutes sooner. Boneless or skinless will not work here: no crisp skin, and much faster.' },
  bonelessThighs: { name: 'Boneless skinless chicken thighs', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [115, 'thigh', 'thighs'], keep: 2, thaw: 1, usda: '05096', n: [121, 19.66, 0, 4.12, 0, 0, 0, 1.1, 95], swap: 'Chicken breast is leaner and dries out sooner. Cut it the same size and check it earlier.' },
  chickenBreast: { name: 'Boneless skinless chicken breast', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [225, 'breast', 'breasts'], keep: 2, thaw: 1, usda: '05062', n: [120, 22.5, 0, 2.62, 0, 0, 0, 0.56, 45], swap: 'Boneless thighs are juicier and more forgiving, and take a few minutes longer.' },
  wholeChicken: { name: 'Whole chicken', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [1800, 'chicken', 'chickens'], keep: 2, thaw: 2, usda: '05006', n: [215, 18.6, 0, 15.06, 0, 0, 0, 4.31, 70] },
  groundBeef: { name: 'Ground beef, 85% lean', store: 'Costco', section: 'Meat & fish', kind: 'fresh', keep: 2, thaw: 1, usda: '23567', n: [215, 18.59, 0, 15, 0, 0, 0, 5.71, 66], swap: 'Ground turkey is leaner and milder. It needs a little more oil and salt.' },
  shortRibs: { name: 'Beef short ribs, bone in', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [340, 'rib', 'ribs'], keep: 4, thaw: 2, usda: '13147', n: [388, 14.4, 0, 36.23, 0, null, 0, 15.76, 49], swap: 'Boneless chuck cut in big pieces. Buy a third less, since there is no bone.' },
  ribeye: { name: 'Ribeye steak, about 1½ inches thick', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [450, 'thick steak', 'thick steaks'], keep: 4, thaw: 1, usda: '23231', n: [241, 18.69, 0.2, 18.43, 0, 0, 0, 8.07, 51], swap: 'New York strip is a little leaner and chewier, and cooks the same way.' },
  porkChop: { name: 'Boneless pork chops, about 1 inch thick', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [200, 'chop', 'chops'], keep: 4, thaw: 1, usda: '10062', n: [155, 21.55, 0, 6.94, 0, 0, 0, 2.45, 48] },
  italianSausage: { name: 'Italian sausage links', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [110, 'link', 'links'], keep: 2, thaw: 1, usda: '07036', n: [346, 14.25, 0.65, 31.33, 0, null, 0, 11.27, 731] },
  bacon: { name: 'Thick-cut bacon', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [35, 'thick slice', 'thick slices'], buy: [340, 'pack', 'packs'], keep: 7, thaw: 1, usda: '10123', n: [417, 12.62, 1.28, 39.69, 0, 1, 0, 13.3, 662], swap: 'Pancetta is not smoked, so the dish tastes cleaner and more Italian.' },
  shrimp: { name: 'Large raw shrimp, peeled', store: 'Costco', section: 'Meat & fish', kind: 'fresh', keep: 2, thaw: 1, usda: '15149', n: [71, 13.61, 0.91, 1.01, 0, 0, 0, 0.26, 566], swap: 'Bay scallops cook just as fast.' },
  salmon: { name: 'Salmon fillet, skin on', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [170, 'fillet', 'fillets'], keep: 2, thaw: 1, usda: '15236', n: [208, 20.42, 0, 13.42, 0, 0, 0, 3.05, 59], swap: 'Trout or arctic char. They are thinner, so start checking early.' },
  scallops: { name: 'Dry-packed sea scallops', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [30, 'large scallop', 'large scallops'], keep: 2, thaw: 1, usda: '15172', n: [69, 12.06, 3.18, 0.49, 0, 0, 0, 0.13, 392], swap: 'Large shrimp. They brown less but take the same sauce.' },
  shavedBeef: { name: 'Shaved beef steak', store: "Trader Joe's", section: 'Meat & fish', kind: 'fresh', buy: [450, 'pack', 'packs'], keep: 2, thaw: 1, usda: '13929', n: [201, 20.3, 0, 12.71, 0, 0, 0, 5.13, 52], swap: 'Sirloin, frozen for 30 minutes so it firms up, then sliced as thin as you can.' },
  // From the Costco label as food databases list it. USDA has rotisserie chicken with less salt.
  rotisserieChicken: { name: 'Rotisserie chicken', store: 'Costco', section: 'Meat & fish', kind: 'fresh', buy: [800, 'chicken', 'chickens'], keep: 1, thaw: 1, usda: 'label', n: [165, 22.4, 0, 8.2, 0, 0, 0, 2.6, 541], swap: 'Any cooked chicken, eaten by its own date.' },
  tofu: { name: 'Extra-firm tofu', store: "Trader Joe's", section: 'Dairy & eggs', kind: 'fresh', each: [400, 'block', 'blocks'], keep: 7, usda: '16281', n: [85, 10.92, 0.97, 4.19, 0.9, 0.4, 0, 0.71, 33] },
  egg: { name: 'Large eggs', store: 'Costco', section: 'Dairy & eggs', kind: 'fresh', each: [50, 'egg', 'eggs'], buy: [600, 'dozen', 'dozen'], usda: '01123', n: [143, 12.56, 0.72, 9.51, 0, 0.37, 0, 3.13, 142] },
  butter: { name: 'Unsalted butter', store: 'Costco', section: 'Dairy & eggs', kind: 'staple', tsp: 4.7, usda: '01145', n: [717, 0.85, 0.06, 81.11, 0, 0.06, 0, 50.49, 11], swap: 'Salted butter works. Hold back some of the salt and taste at the end.' },
  parmesan: { name: 'Parmesan, in a wedge', store: 'Costco', section: 'Dairy & eggs', kind: 'staple', tsp: 1.7, usda: '01033', n: [392, 35.75, 3.22, 25.83, 0, 0.8, 0, 16.41, 1376], swap: 'Pecorino Romano is saltier and sharper. Use a little less.' },
  pecorino: { name: 'Pecorino Romano, in a wedge', store: "Trader Joe's", section: 'Dairy & eggs', kind: 'fresh', buy: [200, 'wedge', 'wedges'], tsp: 1.7, usda: '01038', n: [387, 31.8, 3.63, 26.94, 0, 0.73, 0, 17.11, 1433], swap: 'All Parmesan. The dish is milder and a little sweeter.' },
  feta: { name: 'Feta, in a block', store: "Trader Joe's", section: 'Dairy & eggs', kind: 'fresh', buy: [200, 'block', 'blocks'], usda: '01019', n: [264, 14.21, 4.09, 21.28, 0, 4.09, 0, 14.95, 917], swap: 'Goat cheese is creamier and less salty.' },
  cheddar: { name: 'Sharp cheddar', store: 'Costco', section: 'Dairy & eggs', kind: 'fresh', usda: '01009', n: [404, 22.87, 3.09, 33.31, 0, 0.48, 0, 18.87, 653], swap: 'Any cheese that melts well, such as Gruyère or Monterey Jack.' },
  americanCheese: { name: 'American cheese', store: 'Costco', section: 'Dairy & eggs', kind: 'fresh', each: [20, 'slice', 'slices'], buy: [300, 'pack', 'packs'], usda: '01042', n: [366, 18.13, 4.78, 30.71, 0, 2.26, 0, 18.06, 1671], swap: 'Thin slices of cheddar. They taste sharper and melt less smoothly.' },
  greekYogurt: { name: 'Plain whole-milk Greek yogurt', store: 'Costco', section: 'Dairy & eggs', kind: 'fresh', tsp: 5, usda: '01293', n: [97, 9, 3.98, 5, 0, 4, 0, 2.4, 35], swap: 'Sour cream is richer and a little less tangy.' },
  cream: { name: 'Heavy cream', store: "Trader Joe's", section: 'Dairy & eggs', kind: 'fresh', tsp: 5, usda: '01053', n: [340, 2.84, 2.74, 36.08, 0, 2.92, 0, 23.03, 27], swap: 'Half and half makes a thinner sauce. Never let it boil hard.' },
  milk: { name: 'Whole milk', store: 'Food Lion', section: 'Dairy & eggs', kind: 'fresh', tsp: 5, usda: '01077', n: [61, 3.15, 4.8, 3.25, 0, 5.05, 0, 1.86, 43] },
  yukonGold: { name: 'Small Yukon Gold potatoes', store: "Trader Joe's", section: 'Produce', kind: 'fresh', each: [110, 'small potato', 'small potatoes'], usda: '11352', n: [77, 2.05, 17.49, 0.09, 2.1, 0.82, 0, 0.03, 6], swap: 'Red potatoes work the same way. Russets come out fluffier inside and break up more.' },
  sweetPotato: { name: 'Sweet potato', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [250, 'medium sweet potato', 'medium sweet potatoes'], usda: '11507', n: [86, 1.57, 20.12, 0.05, 3, 4.18, 0, 0.02, 55] },
  greenBeans: { name: 'Trimmed green beans', store: "Trader Joe's", section: 'Produce', kind: 'fresh', usda: '11052', n: [31, 1.83, 6.97, 0.22, 2.7, 3.26, 0, 0.05, 6], swap: 'Broccolini or small broccoli florets take about the same time and brown more at the tips.' },
  broccoli: { name: 'Broccoli florets', store: 'Costco', section: 'Produce', kind: 'fresh', usda: '11090', n: [34, 2.82, 6.64, 0.37, 2.6, 1.7, 0, 0.04, 33], swap: 'Cauliflower takes a few minutes longer and tastes nuttier.' },
  broccolini: { name: 'Broccolini', store: "Trader Joe's", section: 'Produce', kind: 'fresh', each: [225, 'bunch', 'bunches'], usda: '11090', n: [34, 2.82, 6.64, 0.37, 2.6, 1.7, 0, 0.04, 33], swap: 'Broccoli cut into long, thin florets.' },
  cauliflower: { name: 'Cauliflower florets', store: "Trader Joe's", section: 'Produce', kind: 'fresh', usda: '11135', n: [25, 1.92, 4.97, 0.28, 2, 1.91, 0, 0.13, 30], swap: 'Broccoli browns faster at the tips. Check it early.' },
  brusselsSprouts: { name: 'Brussels sprouts', store: 'Costco', section: 'Produce', kind: 'fresh', usda: '11098', n: [43, 3.38, 8.95, 0.3, 3.8, 2.2, 0, 0.06, 25] },
  asparagus: { name: 'Asparagus, medium thick', store: 'Costco', section: 'Produce', kind: 'fresh', each: [340, 'bunch', 'bunches'], usda: '11011', n: [20, 2.2, 3.88, 0.12, 2.1, 1.88, 0, 0.04, 2], swap: 'Green beans take a few minutes longer.' },
  zucchini: { name: 'Zucchini', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [200, 'medium zucchini', 'medium zucchini'], usda: '11477', n: [17, 1.21, 3.11, 0.32, 1, 2.5, 0, 0.08, 8] },
  carrot: { name: 'Carrots', store: 'Costco', section: 'Produce', kind: 'fresh', each: [70, 'medium carrot', 'medium carrots'], usda: '11124', n: [41, 0.93, 9.58, 0.24, 2.8, 4.74, 0, 0.04, 69] },
  celery: { name: 'Celery', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [40, 'stalk', 'stalks'], buy: [400, 'bunch', 'bunches'], usda: '11143', n: [16, 0.69, 2.97, 0.17, 1.6, 1.34, 0, 0.04, 80] },
  onion: { name: 'Yellow onion', store: 'Costco', section: 'Produce', kind: 'staple', each: [200, 'medium onion', 'medium onions'], usda: '11282', n: [40, 1.1, 9.34, 0.1, 1.7, 4.24, 0, 0.04, 4], swap: 'Shallots are sweeter and milder. Use the same weight.' },
  shallot: { name: 'Shallot', store: "Trader Joe's", section: 'Produce', kind: 'fresh', each: [40, 'shallot', 'shallots'], usda: '11677', n: [72, 2.5, 16.8, 0.1, 3.2, 7.87, 0, 0.02, 12], swap: 'Finely chopped onion, a little less of it.' },
  scallion: { name: 'Scallions', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [15, 'scallion', 'scallions'], buy: [90, 'bunch', 'bunches'], usda: '11291', n: [32, 1.83, 7.34, 0.19, 2.6, 2.33, 0, 0.03, 16], swap: 'Chives are milder.' },
  garlic: { name: 'Garlic', store: 'Costco', section: 'Produce', kind: 'staple', each: [5, 'clove', 'cloves'], buy: [45, 'head', 'heads'], usda: '11215', n: [149, 6.36, 33.06, 0.5, 2.1, 1, 0, 0.09, 17], swap: 'Garlic powder: about a quarter teaspoon stands in for 2 cloves, with a flatter taste.' },
  ginger: { name: 'Fresh ginger', store: 'Food Lion', section: 'Produce', kind: 'fresh', buy: [100, 'small piece', 'small pieces'], tsp: 2, usda: '11216', n: [80, 1.82, 17.77, 0.75, 2, 1.7, 0, 0.2, 13], swap: 'Frozen ginger cubes work the same way.' },
  redPepper: { name: 'Red bell pepper', store: 'Costco', section: 'Produce', kind: 'fresh', each: [160, 'pepper', 'peppers'], usda: '11821', n: [31, 0.99, 6.03, 0.3, 2.1, 4.2, 0, 0.03, 4], swap: 'Yellow or orange peppers are just as sweet. Green ones are more bitter.' },
  mushrooms: { name: 'Cremini mushrooms', store: 'Costco', section: 'Produce', kind: 'fresh', each: [225, 'small box', 'small boxes'], usda: '11266', n: [22, 2.5, 4.3, 0.1, 0.6, 1.72, 0, 0.01, 6], swap: 'White mushrooms are milder and hold more water, so brown them a little longer.' },
  spinach: { name: 'Baby spinach', store: 'Costco', section: 'Produce', kind: 'fresh', buy: [140, 'bag', 'bags'], usda: '11457', n: [23, 2.86, 3.63, 0.39, 2.2, 0.42, 0, 0.06, 79], swap: 'Chopped kale needs about 3 more minutes.' },
  kale: { name: 'Kale', store: "Trader Joe's", section: 'Produce', kind: 'fresh', buy: [200, 'bunch', 'bunches'], usda: '11233', n: [49, 4.28, 8.75, 0.93, 3.6, 2.26, 0, 0.09, 38], swap: 'Spinach softens in under a minute.' },
  cabbage: { name: 'Green cabbage', store: 'Food Lion', section: 'Produce', kind: 'fresh', buy: [900, 'small head', 'small heads'], usda: '11109', n: [25, 1.28, 5.8, 0.1, 2.5, 3.2, 0, 0.03, 18] },
  romaine: { name: 'Romaine lettuce', store: 'Costco', section: 'Produce', kind: 'fresh', buy: [300, 'head', 'heads'], usda: '11251', n: [17, 1.23, 3.29, 0.3, 2.1, 1.19, 0, 0.04, 8], swap: 'Finely sliced cabbage is crunchier and keeps for longer.' },
  arugula: { name: 'Arugula', store: "Trader Joe's", section: 'Produce', kind: 'fresh', buy: [140, 'bag', 'bags'], usda: '11959', n: [25, 2.58, 3.65, 0.66, 1.6, 2.05, 0, 0.09, 27], swap: 'Any small salad leaf. Arugula is the pepperiest.' },
  cherryTomatoes: { name: 'Cherry tomatoes', store: 'Costco', section: 'Produce', kind: 'fresh', each: [15, 'tomato', 'tomatoes'], buy: [280, 'small box', 'small boxes'], usda: '11529', n: [18, 0.88, 3.89, 0.2, 1.2, 2.63, 0, 0.03, 5] },
  cucumber: { name: 'Cucumber', store: 'Costco', section: 'Produce', kind: 'fresh', each: [250, 'medium cucumber', 'medium cucumbers'], usda: '11205', n: [15, 0.65, 3.63, 0.11, 0.5, 1.67, 0, 0.04, 2] },
  avocado: { name: 'Avocado', store: 'Costco', section: 'Produce', kind: 'fresh', each: [140, 'avocado', 'avocados'], usda: '09038', n: [167, 1.96, 8.64, 15.41, 6.8, 0.3, 0, 2.13, 8] },
  lemon: { name: 'Lemon', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [120, 'lemon', 'lemons'], usda: '09152', n: [22, 0.35, 6.9, 0.24, 0.3, 2.52, 0, 0.04, 1], swap: 'Use white wine vinegar for the juice, half as much. You lose the fragrance of the peel.' },
  lime: { name: 'Lime', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [70, 'lime', 'limes'], usda: '09160', n: [25, 0.42, 8.42, 0.07, 0.4, 1.69, 0, 0.01, 2], swap: 'Lemon is less floral but just as bright.' },
  parsley: { name: 'Flat-leaf parsley', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [7.5, 'small handful', 'small handfuls'], buy: [45, 'bunch', 'bunches'], usda: '11297', n: [36, 2.97, 6.33, 0.79, 3.3, 0.85, 0, 0.13, 56], swap: 'Dill or basil. Dill tastes grassier, basil sweeter.' },
  cilantro: { name: 'Cilantro', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [7.5, 'small handful', 'small handfuls'], buy: [45, 'bunch', 'bunches'], usda: '11165', n: [23, 2.13, 3.67, 0.52, 2.8, 0.87, 0, 0.01, 46], swap: 'Parsley, or basil in a curry.' },
  basil: { name: 'Fresh basil', store: "Trader Joe's", section: 'Produce', kind: 'fresh', each: [7.5, 'small handful', 'small handfuls'], buy: [30, 'small pack', 'small packs'], usda: '02044', n: [23, 3.15, 2.65, 0.64, 1.6, 0.3, 0, 0.04, 4], swap: 'Parsley is less sweet.' },
  dill: { name: 'Fresh dill', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [7.5, 'small handful', 'small handfuls'], buy: [20, 'small pack', 'small packs'], usda: '02045', n: [43, 3.46, 7.02, 1.12, 2.1, null, 0, 0.06, 61], swap: 'Parsley or chives.' },
  mint: { name: 'Fresh mint', store: "Trader Joe's", section: 'Produce', kind: 'fresh', each: [7.5, 'small handful', 'small handfuls'], buy: [20, 'small pack', 'small packs'], usda: '02065', n: [44, 3.29, 8.41, 0.73, 6.8, null, 0, 0.19, 30], swap: 'Basil or parsley.' },
  thyme: { name: 'Fresh thyme', store: "Trader Joe's", section: 'Produce', kind: 'fresh', each: [1, 'sprig', 'sprigs'], buy: [15, 'small pack', 'small packs'], usda: '02049', n: [101, 5.56, 24.45, 1.68, 14, null, 0, 0.47, 9], swap: 'Dried thyme, about a quarter teaspoon for every 3 sprigs.' },
  rosemary: { name: 'Fresh rosemary', store: "Trader Joe's", section: 'Produce', kind: 'fresh', each: [3, 'sprig', 'sprigs'], buy: [15, 'small pack', 'small packs'], usda: '02063', n: [131, 3.31, 20.7, 5.86, 14.1, null, 0, 2.84, 26], swap: 'Thyme is gentler.' },
  chives: { name: 'Chives', store: 'Food Lion', section: 'Produce', kind: 'fresh', buy: [20, 'small pack', 'small packs'], tsp: 1, usda: '11156', n: [30, 3.27, 4.35, 0.73, 2.5, 1.85, 0, 0.15, 3], swap: 'The green part of a scallion, sliced thin.' },
  oliveOil: { name: 'Extra virgin olive oil', store: 'Costco', section: 'Pantry', kind: 'staple', tsp: 4.5, usda: '04053', n: [884, 0, 0, 100, 0, 0, 0, 13.81, 2], swap: 'Avocado oil smokes less when roasting. Keep olive oil for sauces.' },
  neutralOil: { name: 'Avocado or canola oil', store: 'Costco', section: 'Pantry', kind: 'staple', tsp: 4.5, usda: '04581', n: [884, 0, 0, 100, 0, null, 0, 11.56, 0], swap: 'Any oil without much taste. Not extra virgin olive oil on high heat.' },
  sesameOil: { name: 'Toasted sesame oil', store: "Trader Joe's", section: 'Pantry', kind: 'staple', tsp: 4.5, usda: '04058', n: [884, 0, 0, 100, 0, 0, 0, 14.2, 0], swap: 'Leave it out. Nothing else tastes quite like it.' },
  // Sodium from a Dijon label. The USDA entry is for milder yellow mustard.
  dijon: { name: 'Dijon mustard', store: "Trader Joe's", section: 'Pantry', kind: 'staple', tsp: 5, usda: '02046', n: [60, 3.74, 5.83, 3.34, 4, 0.92, 0, 0.21, 2300], swap: 'Whole grain mustard. The sauce is milder and separates sooner.' },
  mayo: { name: 'Mayonnaise', store: "Trader Joe's", section: 'Pantry', kind: 'staple', tsp: 4.6, usda: '04025', n: [680, 0.96, 0.57, 74.85, 0, 0.57, 0, 11.7, 635], swap: 'Plain Greek yogurt is lighter and tangier.' },
  // Added sugar depends on the brand, so it stays unknown.
  ketchup: { name: 'Ketchup', store: 'Costco', section: 'Pantry', kind: 'staple', tsp: 5.7, usda: '11935', n: [101, 1.04, 27.4, 0.1, 0.3, 21.27, null, 0.01, 907], swap: 'Tomato paste with a little honey and a few drops of vinegar.' },
  dillPickles: { name: 'Dill pickles', store: 'Costco', section: 'Pantry', kind: 'staple', usda: '11937', n: [12, 0.5, 2.41, 0.3, 1, 1.07, 0, 0.08, 809], swap: 'Thin cucumber with a pinch of salt and a few drops of vinegar.' },
  // From the label, as food databases list it. They disagree on fiber and saturated fat, so those stay unknown.
  soyaki: { name: 'Soyaki sauce', store: "Trader Joe's", section: 'Pantry', kind: 'staple', tsp: 6, usda: 'label', n: [222, 5.6, 27.8, 11.1, null, 22.2, null, null, 2722], swap: 'Two parts soy sauce, one part honey, and a little garlic, ginger and sesame oil.' },
  soySauce: { name: 'Soy sauce', store: 'Costco', section: 'Pantry', kind: 'staple', tsp: 6, usda: '16123', n: [53, 8.14, 4.93, 0.57, 0.8, 0.4, 0, 0.07, 5493], swap: 'Tamari tastes almost the same.' },
  fishSauce: { name: 'Fish sauce', store: "Trader Joe's", section: 'Pantry', kind: 'fresh', buy: [300, 'bottle', 'bottles'], tsp: 6, usda: '06179', n: [35, 5.06, 3.64, 0.01, 0, 3.64, 0, 0, 7851], swap: 'Soy sauce, the same amount. Less funky, still savory.' },
  sherryVinegar: { name: 'Sherry or red wine vinegar', store: "Trader Joe's", section: 'Pantry', kind: 'staple', tsp: 5, usda: '02068', n: [19, 0.04, 0.27, 0, 0, 0, 0, 0, 8], swap: 'Lemon juice, the same amount.' },
  chiliCrisp: { name: 'Chili crisp', store: "Trader Joe's", section: 'Pantry', kind: 'staple', tsp: 5, usda: 'label: Chili Onion Crunch', n: [690, 6.3, 25, 62.5, 6.3, 6.3, 0, 9.4, 940], swap: 'Red pepper flakes in a little warm oil.' },
  stock: { name: 'Low-sodium chicken broth', store: 'Costco', section: 'Pantry', kind: 'staple', usda: '06183', n: [7, 1.36, 0.38, 0, 0, 0.22, 0, 0, 231], swap: 'Water with a little stock concentrate.' },
  beefStock: { name: 'Low-sodium beef broth', store: 'Costco', section: 'Pantry', kind: 'staple', usda: '06170', n: [13, 1.97, 1.2, 0.09, 0, 0.54, 0, 0.04, 198], swap: 'Chicken broth is lighter but works.' },
  tomatoes: { name: 'Canned whole peeled tomatoes', store: 'Costco', section: 'Pantry', kind: 'fresh', each: [800, 'large can', 'large cans'], usda: '11531', n: [16, 0.79, 3.47, 0.25, 1.9, 2.55, 0, 0.03, 115], swap: 'Canned crushed tomatoes make a smoother sauce and need less cooking.' },
  tomatoPaste: { name: 'Tomato paste', store: 'Costco', section: 'Pantry', kind: 'staple', tsp: 5.5, usda: '11546', n: [82, 4.32, 18.91, 0.47, 4.1, 12.18, 0, 0.1, 59] },
  coconutMilk: { name: 'Full-fat coconut milk', store: "Trader Joe's", section: 'Pantry', kind: 'fresh', each: [400, 'can', 'cans'], usda: '12118', n: [197, 2.02, 2.81, 21.33, null, null, 0, 18.91, 13], swap: 'Light coconut milk is thinner and less rich.' },
  lightCoconutMilk: { name: 'Light coconut milk', store: "Trader Joe's", section: 'Pantry', kind: 'fresh', each: [400, 'can', 'cans'], usda: 'branded:2084517', n: [72.3, 0.43, 1.45, 7.25, 0, 0, 0, 6.53, 7.2] },
  redCurryPaste: { name: 'Thai red curry paste', store: 'Food Lion', section: 'Pantry', kind: 'fresh', buy: [110, 'jar', 'jars'], tsp: 5, usda: 'label: Thai Kitchen', n: [100, 6.7, 20, 0, 6.7, 0, 0, 0, 1900], swap: 'Yellow curry paste is milder.' },
  chickpeas: { name: 'Canned chickpeas', store: 'Costco', section: 'Pantry', kind: 'fresh', each: [250, 'drained can', 'drained cans'], usda: '16359', n: [138, 7.04, 22.87, 2.47, 6.3, 4, 0, 0.21, 212], swap: 'White beans are softer and creamier.' },
  whiteBeans: { name: 'Canned white beans', store: "Trader Joe's", section: 'Pantry', kind: 'fresh', each: [250, 'drained can', 'drained cans'], usda: '16051', n: [114, 7.26, 21.2, 0.29, 4.8, 0.29, 0, 0.07, 340], swap: 'Chickpeas stay firmer.' },
  blackBeans: { name: 'Canned black beans', store: "Trader Joe's", section: 'Pantry', kind: 'fresh', each: [250, 'drained can', 'drained cans'], usda: '16018', n: [91, 6.03, 16.55, 0.29, 6.9, 0.23, 0, 0.08, 384], swap: 'Pinto beans are softer and creamier.' },
  // Added sugar depends on the brand, so it stays unknown.
  salsa: { name: 'Red salsa, medium', store: 'Costco', section: 'Pantry', kind: 'fresh', tsp: 5.3, buy: [450, 'jar', 'jars'], usda: '06164', n: [29, 1.52, 6.64, 0.17, 1.9, 4.01, null, 0.02, 711], swap: 'Chopped canned tomatoes with a squeeze of lime and a pinch of red pepper flakes.' },
  tortillaChips: { name: 'Plain tortilla chips', store: 'Costco', section: 'Pantry', kind: 'fresh', buy: [300, 'bag', 'bags'], usda: '19056', n: [472, 7.1, 67.78, 20.68, 5.4, 0.78, 0, 2.81, 328], swap: 'Corn tortillas, cut in strips and crisped in a little oil.' },
  lentils: { name: 'Dried brown lentils', store: 'Food Lion', section: 'Pantry', kind: 'staple', usda: '16069', n: [352, 24.63, 63.35, 1.06, 10.7, 2.03, 0, 0.15, 6] },
  tuna: { name: 'Canned tuna in olive oil', store: 'Costco', section: 'Pantry', kind: 'fresh', each: [110, 'drained can', 'drained cans'], usda: '15119', n: [198, 29.13, 0, 8.21, 0, 0, 0, 1.53, 416], swap: 'Canned salmon.' },
  anchovy: { name: 'Anchovy fillets in oil', store: "Trader Joe's", section: 'Pantry', kind: 'staple', each: [4, 'fillet', 'fillets'], buy: [55, 'small tin', 'small tins'], usda: '15002', n: [210, 28.89, 0, 9.71, 0, 0, 0, 2.2, 3668], swap: 'A splash of fish sauce or soy sauce.' },
  capers: { name: 'Capers', store: "Trader Joe's", section: 'Pantry', kind: 'staple', tsp: 3, usda: '02054', n: [23, 2.36, 4.89, 0.86, 3.2, 0.41, 0, 0.23, 2348], swap: 'Chopped green olives.' },
  olives: { name: 'Pitted Kalamata olives', store: 'Costco', section: 'Pantry', kind: 'fresh', each: [4, 'olive', 'olives'], buy: [180, 'jar', 'jars'], usda: '09193', n: [115, 0.84, 6.26, 10.68, 3.2, 0, 0, 1.42, 735] },
  rigatoni: { name: 'Rigatoni', store: "Trader Joe's", section: 'Pantry', kind: 'staple', usda: '20120', n: [371, 13.04, 74.67, 1.51, 3.2, 2.67, 0, 0.28, 6], swap: 'Any thick tube, such as penne.' },
  spaghetti: { name: 'Spaghetti', store: "Trader Joe's", section: 'Pantry', kind: 'staple', usda: '20120', n: [371, 13.04, 74.67, 1.51, 3.2, 2.67, 0, 0.28, 6], swap: 'Linguine or bucatini.' },
  jasmineRice: { name: 'Jasmine rice', store: 'Costco', section: 'Pantry', kind: 'staple', usda: '20044', n: [365, 7.13, 79.95, 0.66, 1.3, 0.12, 0, 0.18, 5], swap: 'Basmati is less sticky.' },
  cookedRice: { name: 'Cooked rice, cold', store: 'Costco', section: 'Pantry', kind: 'fresh', usda: '20045', n: [130, 2.69, 28.17, 0.28, 0.4, 0.05, 0, 0.08, 1], swap: 'Microwave pouch rice, cooled.' },
  quinoa: { name: 'Quinoa', store: 'Costco', section: 'Pantry', kind: 'staple', usda: '20035', n: [368, 14.12, 64.16, 6.07, 7, null, 0, 0.71, 5] },
  // From the label, as food databases list it.
  gnocchi: { name: 'Potato gnocchi, shelf-stable', store: "Trader Joe's", section: 'Pantry', kind: 'fresh', buy: [500, 'pack', 'packs'], usda: 'label', n: [155, 3.6, 33.6, 0.5, null, null, null, null, 773], swap: 'Fresh gnocchi from the fridge. Not frozen or cauliflower gnocchi, which hold too much water.' },
  polenta: { name: 'Polenta or coarse cornmeal', store: "Trader Joe's", section: 'Pantry', kind: 'fresh', buy: [500, 'bag', 'bags'], usda: '20022', n: [370, 7.11, 79.45, 1.75, 3.9, 1.61, 0, 0.22, 7], swap: 'Mashed potatoes, or wide noodles.' },
  panko: { name: 'Dry breadcrumbs', store: 'Food Lion', section: 'Pantry', kind: 'staple', tsp: 2.3, usda: '18079', n: [395, 13.35, 71.98, 5.3, 4.5, 6.2, 0, 1.2, 732], swap: 'Stale bread, crumbled.' },
  flour: { name: 'All-purpose flour', store: 'Food Lion', section: 'Pantry', kind: 'staple', tsp: 2.6, usda: '20081', n: [364, 10.33, 76.31, 0.98, 2.7, 0.27, 0, 0.15, 2], swap: 'Cornstarch, half as much, stirred into cold water first.' },
  cornstarch: { name: 'Cornstarch', store: 'Food Lion', section: 'Pantry', kind: 'staple', tsp: 2.7, usda: '20027', n: [381, 0.26, 91.27, 0.05, 0.9, 0, 0, 0.01, 9], swap: 'Flour, twice as much.' },
  honey: { name: 'Honey', store: 'Costco', section: 'Pantry', kind: 'staple', tsp: 7, usda: '19296', n: [304, 0.3, 82.4, 0, 0.2, 82.12, 82.12, 0, 4], swap: 'Maple syrup.' },
  brownSugar: { name: 'Brown sugar', store: 'Food Lion', section: 'Pantry', kind: 'staple', tsp: 4.5, usda: '19334', n: [380, 0.12, 98.09, 0, 0, 97.02, 97.02, 0, 28], swap: 'White sugar or honey.' },
  sugar: { name: 'Sugar', store: 'Food Lion', section: 'Pantry', kind: 'staple', tsp: 4.2, usda: '19335', n: [387, 0, 99.98, 0, 0, 99.8, 99.8, 0, 1], swap: 'Honey.' },
  tahini: { name: 'Tahini', store: "Trader Joe's", section: 'Pantry', kind: 'fresh', buy: [300, 'jar', 'jars'], tsp: 5, usda: '12166', n: [595, 17, 21.19, 53.76, 9.3, 0.49, 0, 7.53, 115], swap: 'Smooth peanut butter gives a sweeter, nuttier sauce.' },
  almonds: { name: 'Roasted almonds', store: 'Costco', section: 'Pantry', kind: 'fresh', usda: '12061', n: [579, 21.15, 21.55, 49.93, 12.5, 4.35, 0, 3.8, 1], swap: 'Any nut you have.' },
  redWine: { name: 'Dry red wine', store: 'Costco', section: 'Pantry', kind: 'fresh', usda: '14096', n: [85, 0.07, 2.61, 0, 0, 0.62, 0, 0, 4], swap: 'More broth, plus a small splash of vinegar.' },
  whiteWine: { name: 'Dry white wine', store: 'Costco', section: 'Pantry', kind: 'fresh', usda: '14106', n: [82, 0.07, 2.6, 0, 0, 0.96, 0, 0, 5], swap: 'More broth, plus a squeeze of lemon.' },
  peas: { name: 'Frozen peas', store: 'Costco', section: 'Frozen', kind: 'staple', usda: '11312', n: [77, 5.22, 13.62, 0.4, 4.5, 5, 0, 0.07, 108] },
  // From the label, as food databases list it.
  gyoza: { name: 'Frozen chicken gyoza potstickers', store: "Trader Joe's", section: 'Frozen', kind: 'fresh', each: [20, 'potsticker', 'potstickers'], buy: [454, 'bag', 'bags'], usda: 'label', n: [143, 7.1, 21.4, 3.4, 2.9, null, null, 1.4, 393], swap: 'Pork or vegetable gyoza cook the same way.' },
  corn: { name: 'Frozen corn', store: 'Costco', section: 'Frozen', kind: 'fresh', usda: '11178', n: [88, 3.02, 20.71, 0.78, 2.1, 2.5, 0, 0.12, 3] },
  crustyBread: { name: 'Crusty bread', store: 'Food Lion', section: 'Bakery', kind: 'fresh', each: [40, 'thick slice', 'thick slices'], buy: [400, 'loaf', 'loaves'], usda: '18029', n: [272, 10.75, 51.88, 2.42, 2.2, 4.62, 0, 0.53, 602], swap: 'Pita, warmed.' },
  burgerBuns: { name: 'Hamburger buns', store: "Trader Joe's", section: 'Bakery', kind: 'fresh', each: [52, 'bun', 'buns'], buy: [416, 'pack', 'packs'], usda: '18350', n: [279, 9.77, 50.12, 3.91, 1.8, 7.28, null, 0.84, 494], swap: 'Two slices of any soft bread. Freeze spare buns, and toast them from frozen.' },
  cornTortillas: { name: 'Small corn tortillas', store: "Trader Joe's", section: 'Bakery', kind: 'fresh', each: [26, 'tortilla', 'tortillas'], buy: [310, 'pack', 'packs'], usda: '18363', n: [218, 5.7, 44.64, 2.85, 6.3, 0.88, 0, 0.45, 45], swap: 'Small flour tortillas brown faster and stay softer.' },
  pita: { name: 'Pita bread', store: "Trader Joe's", section: 'Bakery', kind: 'fresh', each: [60, 'pita', 'pitas'], buy: [360, 'pack', 'packs'], usda: '18041', n: [275, 9.1, 55.7, 1.2, 2.2, 1.3, 0, 0.17, 536] },
  flourTortilla: { name: 'Flour tortillas', store: 'Costco', section: 'Bakery', kind: 'fresh', each: [45, 'tortilla', 'tortillas'], buy: [360, 'pack', 'packs'], usda: '18364', n: [306, 8.2, 49.38, 7.99, 3.5, 3.71, 0, 2.92, 736] },
  kosherSalt: { name: 'Kosher salt', store: 'Food Lion', section: 'Spices', kind: 'staple', usda: '02047', n: [0, 0, 0, 0, 0, 0, 0, 0, 38758], swap: 'Any salt works by weight. Choose your brand in Kitchen, Settings so the spoon amounts match it.' },
  flakySalt: { name: 'Flaky sea salt', store: "Trader Joe's", section: 'Spices', kind: 'staple', tsp: 2, usda: '02047', n: [0, 0, 0, 0, 0, 0, 0, 0, 38758], swap: 'A smaller pinch of kosher salt.' },
  blackPepper: { name: 'Ground black pepper', store: 'Costco', section: 'Spices', kind: 'staple', tsp: 2.3, usda: '02030', n: [251, 10.39, 63.95, 3.26, 25.3, 0.64, 0, 1.39, 20] },
  smokedPaprika: { name: 'Smoked paprika', store: "Trader Joe's", section: 'Spices', kind: 'staple', tsp: 2.3, usda: '02028', n: [282, 14.14, 53.99, 12.89, 34.9, 10.34, 0, 2.14, 68], swap: 'Sweet paprika gives the same color without the smoky taste.' },
  garlicPowder: { name: 'Garlic powder', store: 'Costco', section: 'Spices', kind: 'staple', tsp: 3.1, usda: '02020', n: [331, 16.55, 72.73, 0.73, 9, 2.43, 0, 0.25, 60], swap: 'Leave it out. Fresh garlic burns at this heat.' },
  chiliPowder: { name: 'Chili powder', store: 'Costco', section: 'Spices', kind: 'staple', tsp: 2.7, usda: '02009', n: [282, 13.46, 49.7, 14.28, 34.8, 7.19, 0, 2.46, 2867], swap: 'Smoked paprika with a pinch of cumin and red pepper flakes.' },
  cumin: { name: 'Ground cumin', store: "Trader Joe's", section: 'Spices', kind: 'staple', tsp: 2.1, usda: '02014', n: [375, 17.81, 44.24, 22.27, 10.5, 2.25, 0, 1.53, 168], swap: 'Ground coriander is lighter and more lemony.' },
  chiliFlakes: { name: 'Red pepper flakes', store: 'Food Lion', section: 'Spices', kind: 'staple', tsp: 1.8, usda: '02031', n: [318, 12.01, 56.63, 17.27, 27.2, 10.34, 0, 3.26, 30], swap: 'A small pinch of cayenne.' },
  oregano: { name: 'Dried oregano', store: 'Food Lion', section: 'Spices', kind: 'staple', tsp: 1, usda: '02027', n: [265, 9, 68.92, 4.28, 42.5, 4.09, 0, 1.55, 25], swap: 'Dried thyme.' },
  bayLeaf: { name: 'Bay leaves', store: 'Food Lion', section: 'Spices', kind: 'staple', each: [0.2, 'leaf', 'leaves'], usda: '02004', n: [313, 7.61, 74.97, 8.36, 26.3, null, 0, 2.28, 23], swap: 'Leave it out.' },
} satisfies Record<string, Ingredient>;

export type IngredientId = keyof typeof list;
export const ingredients: Record<IngredientId, Ingredient> = list;
