/** The only place a food temperature is written. Source: foodsafety.gov safe minimum internal temperatures. */
interface Temp { food: string; safe: string; best?: string; bestNote?: string; note?: string }

export const temps = {
  poultry: { food: 'Chicken, turkey and all poultry', safe: '165°F', note: 'Whole or ground' },
  thighs: { food: 'Chicken thighs', safe: '165°F', best: '175 to 185°F', bestNote: 'Safe at 165°F, but far more tender here' },
  ground: { food: 'Ground beef, pork, lamb and their sausage', safe: '160°F' },
  whole: { food: 'Beef, pork, lamb: steaks, chops, roasts', safe: '145°F', note: 'Then rest 3 minutes' },
  fish: { food: 'Fish', safe: '145°F', note: 'Or opaque and flakes easily' },
  shellfish: { food: 'Shrimp, scallops, lobster, crab', safe: 'Pearly or white, and opaque' },
  clams: { food: 'Clams, mussels, oysters', safe: 'Shells open during cooking' },
  eggs: { food: 'Eggs', safe: 'Yolk and white firm', note: 'Egg dishes 160°F' },
  leftovers: { food: 'Leftovers and casseroles', safe: '165°F' },
} satisfies Record<string, Temp>;

export type TempKey = keyof typeof temps;
