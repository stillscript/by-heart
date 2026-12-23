import type { TempKey } from './temps.ts';
import type { IngredientId } from './ingredients.ts';
import type { ToolId } from './kitchen.ts';

export type Servings = 1 | 2 | 4;
/** One value for every serving size, or one per size. Scaling is written out, never multiplied. */
export type By<T> = T | { 1: T; 2: T; 4: T };
export type Method = 'fryer' | 'oven';
export type Level = 'low' | 'medium-low' | 'medium' | 'medium-high' | 'high';
export type Burner = 'front-left' | 'front-right' | 'back-left' | 'back-right' | 'center';

export type Heat =
  | { on: 'burner'; burner: Burner; level: Level; flame: string }
  | { on: 'oven'; setF: number }
  /** What sits in each air fryer drawer. Leave a drawer out when it is off. */
  | { on: 'fryer'; left?: { food: string; setF: number }; right?: { food: string; setF: number } };

export interface Use { ing: IngredientId; g: By<number>; cut?: string }
export interface Timer { id: string; name: string; min: By<number> }
export interface Problem { sign: string; fix: string }

export interface Step {
  id: string;
  part: string;
  hands: 'on' | 'off';
  /** Rough length, used for the total and the start time. */
  min: By<number>;
  /** Read from three feet away, so keep it short. {timer:id}, {temp:key}, {set:380} and {day:3} become live values. */
  text: By<string>;
  /** What to see, hear or smell when it's right. Required whenever there is heat. */
  cue?: string;
  heat?: By<Heat>;
  pan?: ToolId;
  tools?: ToolId[];
  /** Ingredients going in during this step. The shopping and ingredient lists are the sum of these. */
  uses?: Use[];
  timers?: Timer[];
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

export interface Recipe {
  id: string;
  name: string;
  line: string;
  tag: 'B' | 'F';
  level: 1 | 2 | 3 | 4;
  skills: string[];
  lean?: boolean;
  packs?: boolean;
  tested: boolean;
  methods: Method[];
  /** What this many servings means for portions, pans and rounds. Times are added up from the steps. */
  scaleNote: Partial<Record<Method, By<string>>>;
  steps: Step[];
  plating: string[];
  reheat?: string[];
  sources: { name: string; url: string }[];
}
