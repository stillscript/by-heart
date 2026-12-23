export type Store = 'Costco' | "Trader Joe's" | 'Food Lion';

/** Brands differ a lot by volume, so spoon amounts of salt come from the one you use. */
export const salts = {
  diamond: { name: 'Diamond Crystal', tsp: 2.8 },
  morton: { name: 'Morton', tsp: 4.8 },
  table: { name: 'Table salt', tsp: 6 },
};
export type Salt = keyof typeof salts;

interface Ingredient {
  name: string;
  store: Store;
  section: 'Produce' | 'Meat & fish' | 'Dairy & eggs' | 'Pantry' | 'Spices' | 'Frozen';
  kind: 'staple' | 'fresh';
  /** Grams in one teaspoon, for anything measured by spoon. */
  tsp?: number;
  /** Grams in one whole item, with its singular and plural. */
  each?: [number, string, string];
  /** What to use instead, and how the dish changes. */
  swap?: string;
}

const list = {
  chickenThighs: { name: 'Chicken thighs, bone in and skin on', store: 'Costco', section: 'Meat & fish', kind: 'fresh', each: [225, 'large thigh', 'large thighs'], swap: 'Thighs under 170 g finish 4 to 6 minutes sooner. Boneless or skinless will not work here: no crisp skin, and much faster.' },
  yukonGold: { name: 'Small Yukon Gold potatoes', store: "Trader Joe's", section: 'Produce', kind: 'fresh', each: [110, 'small potato', 'small potatoes'], swap: 'Red potatoes work the same way. Russets come out fluffier inside and break up more.' },
  greenBeans: { name: 'Trimmed green beans', store: "Trader Joe's", section: 'Produce', kind: 'fresh', swap: 'Broccolini or small broccoli florets take about the same time and brown more at the tips.' },
  lemon: { name: 'Lemon', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [120, 'lemon', 'lemons'], swap: 'Use white wine vinegar for the juice, half as much. You lose the fragrance of the peel.' },
  parsley: { name: 'Flat-leaf parsley', store: 'Food Lion', section: 'Produce', kind: 'fresh', each: [7.5, 'small handful', 'small handfuls'], swap: 'Dill or basil. Dill tastes grassier, basil sweeter.' },
  kosherSalt: { name: 'Kosher salt', store: 'Food Lion', section: 'Spices', kind: 'staple', swap: 'Any salt works by weight. Choose your brand in My kitchen so the spoon amounts match it.' },
  blackPepper: { name: 'Ground black pepper', store: 'Costco', section: 'Spices', kind: 'staple', tsp: 2.3 },
  smokedPaprika: { name: 'Smoked paprika', store: "Trader Joe's", section: 'Spices', kind: 'staple', tsp: 2.3, swap: 'Sweet paprika gives the same color without the smoky taste.' },
  garlicPowder: { name: 'Garlic powder', store: 'Costco', section: 'Spices', kind: 'staple', tsp: 3.1, swap: 'Leave it out. Fresh garlic burns at this heat.' },
  oliveOil: { name: 'Extra virgin olive oil', store: 'Costco', section: 'Pantry', kind: 'staple', tsp: 4.5, swap: 'Avocado oil for the potatoes and beans smokes less. Keep olive oil for the sauce.' },
  dijon: { name: 'Dijon mustard', store: "Trader Joe's", section: 'Pantry', kind: 'staple', tsp: 5, swap: 'Whole grain mustard. The sauce is milder and separates sooner.' },
} satisfies Record<string, Ingredient>;

export type IngredientId = keyof typeof list;
export const ingredients: Record<IngredientId, Ingredient> = list;
