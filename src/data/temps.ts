/** The only place a food temperature is written. Source: foodsafety.gov safe minimum internal temperatures. */
export interface Temp {
  food: string;
  safe: string;
  note?: string;
  /** Tastes best here, at or above the safe minimum. */
  best?: string;
  bestNote?: string;
  /** Where many cooks stop, below the safe minimum. Always shown beside it and never called safe. */
  lower?: string;
  lowerNote?: string;
  /** When to take it off the first heat, because it climbs afterward. Never for poultry or ground meat. */
  pull?: string;
  pullLower?: string;
}

export const temps = {
  poultry: { food: 'Chicken, turkey and all poultry', safe: '165°F', note: 'Whole, pieces or ground' },
  thighs: { food: 'Chicken thighs', safe: '165°F', best: '175 to 185°F', bestNote: 'Safe at 165°F, but far more tender here' },
  ground: { food: 'Ground beef, pork, lamb, and raw sausage', safe: '160°F' },
  whole: { food: 'Beef, pork, lamb: steaks, chops, roasts', safe: '145°F', note: 'Then rest 3 minutes' },
  steak: { food: 'Thick steak, slow oven then hot pan', safe: '145°F', note: 'Then rest 3 minutes', lower: '130 to 135°F', lowerNote: 'Medium rare', pull: '130°F', pullLower: '115°F' },
  braise: { food: 'Short ribs and other braises', safe: '145°F', best: 'About 200°F', bestNote: 'Safe much earlier, but tough until here' },
  fish: { food: 'Fish', safe: '145°F', note: 'Or opaque and flakes easily', lower: '125 to 130°F', lowerNote: 'Softer center, how many cooks like salmon' },
  shellfish: { food: 'Shrimp, scallops, lobster, crab', safe: 'pearly or white, and opaque' },
  clams: { food: 'Clams, mussels, oysters', safe: 'Shells open during cooking' },
  eggs: { food: 'Eggs', safe: 'Yolk and white firm', lower: 'White set, yolk soft', lowerNote: 'Pasteurized eggs lower the risk' },
  eggDish: { food: 'Egg dishes, such as frittata', safe: '160°F' },
  leftovers: { food: 'Leftovers and casseroles', safe: '165°F' },
} satisfies Record<string, Temp>;

export type TempKey = keyof typeof temps;
