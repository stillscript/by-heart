import type { TempKey } from './temps.ts';
import type { IngredientId } from './ingredients.ts';
import type { ToolId } from './kitchen.ts';

export type Servings = 1 | 2 | 4;
/** One value for every serving size, or one per size. Scaling is written out, never multiplied. */
export type By<T> = T | { 1: T; 2: T; 4?: T };
/** `sear` needs cast iron or stainless steel. A dish that uses it also offers `nonstick`, an honest version for the pans already here. */
export type Method = 'fryer' | 'oven' | 'stove' | 'sear' | 'nonstick';
export type Burner = 'front-left' | 'front-right' | 'back-left' | 'back-right' | 'center';

export type Heat =
  | { on: 'burner'; burner: Burner; level: 'low' | 'medium-low' | 'medium' | 'medium-high' | 'high'; flame: string }
  | { on: 'oven'; setF: number }
  /** What sits in each air fryer drawer. Leave a drawer out when it is off. */
  | { on: 'fryer'; left?: { food: string; setF: number }; right?: { food: string; setF: number } };

export interface Use {
  ing: IngredientId;
  g: By<number>;
  cut?: string;
  /** The share that gets eaten. Leave out when it is all of it. Less for bones, squeezed lemons, fat poured off, pasta water. */
  eaten?: number;
}
export interface Problem { sign: string; fix: string }

export interface Step {
  id: string;
  part: string;
  hands: 'on' | 'off';
  /** Rough length, used for the total and the start time. */
  min: By<number>;
  /** Read from three feet away, so keep it short. {timer:id}, {temp:key}, {set:380} and {day:3} become live values. */
  text: By<string>;
  /** For someone who has cooked this twice: a few words, or '' to skip the step. Never skip a wash, check, preheat or pack step. */
  short: By<string>;
  /** What to see, hear or smell when it's right. Required whenever there is heat. */
  cue?: string;
  heat?: By<Heat>;
  pan?: ToolId;
  tools?: ToolId[];
  /** Ingredients going in during this step. The shopping and ingredient lists are the sum of these. */
  uses?: Use[];
  timers?: { id: string; name: string; min: By<number> }[];
  /** Food temperature to check here, and where the probe goes. */
  check?: { temp: TempKey; probe: string };
  kind?: 'taste' | 'wash' | 'pack' | 'empty-oven' | 'preheat' | 'plate' | 'eat';
  /** Hands are covered in raw meat, so show the next step too and save a tap. */
  raw?: true;
  /** Under 20 words. */
  why?: string;
  wrong?: Problem[];
  /** Leave out to show the step always. */
  method?: Method;
  servings?: Servings[];
}

/** One ingredient for another. `text` replaces the wording of any step that names the old one. */
export interface Swap { out: IngredientId; in: IngredientId; /** Grams of the new one for each gram of the old. */ ratio: number; note: string; lighter?: true; text?: Record<string, By<string>> }

export interface Recipe {
  id: string;
  name: string;
  line: string;
  tag: 'B' | 'F';
  level: 1 | 2 | 3 | 4;
  skills: string[];
  lean?: boolean;
  /** Good cold or reheated at midday. */
  lunch?: boolean;
  packs?: boolean;
  tested: boolean;
  /** Its own list in Recipes: weeknight basics, Trader Joe's shortcuts, or dinners from one Costco chicken. */
  shelf?: 'easy' | 'tj' | 'costco';
  /** Days it keeps in the fridge once cooked. 3 if left out. Less when it starts with food that was already cooked. */
  keeps?: 2;
  /** Best one first. */
  methods: Method[];
  /** Leave out when it scales to 1, 2 and 4. */
  serves?: Servings[];
  /** What this many servings means for portions, pans and rounds. Times are added up from the steps. */
  scaleNote: Partial<Record<Method, By<string>>>;
  steps: Step[];
  /** Finished weight of everything on the plates, without bones. Used when it was not weighed. */
  cookedG: By<number>;
  swaps?: Swap[];
  /** A new dinner from packed portions of another dish. */
  from?: { recipe: string; portions: By<number> };
  /** What to freeze on day one, and how. Batch dishes only. */
  freeze?: string;
  plating: string[];
  reheat?: string[];
  sources: { name: string; url: string }[];
}

/** What was chosen for each slot. */
export type Picks = Record<string, IngredientId[]>;
/** Everything that changes what gets cooked. Swaps are kept as old ingredient to new. */
export interface Choice { servings: Servings; method: Method; swaps?: Partial<Record<IngredientId, IngredientId>>; picks?: Picks; short?: boolean }
export interface Slot { id: string; label: string; /** Most that can be chosen at once. 1 if left out. */ max?: number; options: { ing: IngredientId; note?: string }[] }

/** Dinner from what is in the kitchen: the same order every time, with your own choices in the slots. */
export interface Formula extends Omit<Recipe, 'steps' | 'cookedG'> {
  /** Why this order works, in two or three sentences. */
  works: string;
  slots: Slot[];
  /** The first option of every slot must always give a good dinner. */
  make: (picks: Picks) => { steps: Step[]; cookedG: By<number> };
}
export type Dish = Recipe | Formula;
