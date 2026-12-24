# Writing a dish

One file per dish, `export default { ... } satisfies Recipe`. Adding a dish never touches app code. The model to copy is `src/data/recipes/chicken-thighs.ts`. The shape is in `src/data/types.ts`. Run `node scripts/check.ts <part of the file name>` until it passes and the numbers it prints look right.

## Who it is for
A capable adult who is new to cooking. Never assume a cooking term, a technique or a tool. No cheerleading, no jokes, no "simply" or "just". No em dashes, no emoji. The food has to taste great and the cook has to know why. When two ways are close, pick the one that teaches more. Mostly cooks for one.

## The kitchen
- Gas range, five burners. `front-right` is strongest (sear, boil). `center` is small (simmer). Others: `front-left`, `back-left`, `back-right`. Name the burner whenever a pan or burner changes. Every burner heat has a flame described by size, such as "Flames just licking the edge of the pan".
- Oven with broiler. Pots are stored in it, so an oven dish starts with a step `kind: 'empty-oven'`, then `kind: 'preheat'` with a timer. Never move a hot rack.
- Air fryer with two drawers of about 4 quarts. Use both at once, finishing together. Never overfill. If 4 servings do not fit, use both drawers for the main or cook in two rounds, and say so.
- Pans: `skillet` (deep, glass lid, most likely nonstick), `nonstick`, `enamelPot` (safe for acid), `saucepan`, `aluminumPot` (pasta water only, never tomato, wine or lemon), `bakingDish` (glass, never on a burner, never cold liquid while hot). Nonstick never goes above `medium`, never heats empty, and only meets wood or rubber.
- `castIron`, `stainless`, `dutchOven`, `rack` are not owned yet. A dish that needs a hard sear lists methods `['sear', 'nonstick']` and says honestly in `scaleNote.nonstick` what is lost. Steps that differ carry `method`.
- Any pan that goes in the oven: a step says to check the pan, handle and lid are marked oven-safe.
- Only tools in `kitchen.ts` and ingredients in `ingredients.ts` exist. Do not edit those files. If something is truly missing, pick the closest dish without it and say so in your report.

## Steps
- One step is one screen, read from three feet away. `text` is at most 170 characters. `\n` starts a new line, and each line is one action. Order steps so hands-off time is used: sides, sauce, clearing up.
- `short` is for someone who has cooked it twice: at most 120 characters, or `''` to skip. Steps with `wash`, `empty-oven`, `preheat`, `pack`, a `check` or a timer are never skipped.
- Every timer has a `name` with a first capital, and some step says what to do when "the <Name> timer" rings, written exactly like that: `Rice timer rings: ...`. The same goes for the short version. A timer starts from the step where `{timer:id}` stands. Put it in the text of its own step.
- Every step with heat has a `cue`: what to see, hear or smell. Times guide, cues decide. Never "cook until done".
- Say how to cut each thing and how big. Use `cut` too.
- `why`: under 20 words, only where it teaches something.
- `wrong`: likely problems with a fix that works right now. Two or three when there is heat, at least one otherwise.
- `hands: 'off'` when the cook could walk away. `raw: true` when hands are covered in raw meat.
- `min` is honest for a beginner. The page adds these up.
- Last steps, in order: a `taste` step, `kind: 'plate'`, straight after it `kind: 'eat'`, and for batch dishes `kind: 'pack'` steps with shallow boxes, fridge within 2 hours, and `eat by {day:3}`.

## Amounts
- Grams for 1, 2 and 4 servings, written out as `{ 1: , 2: , 4: }`, including pan, rounds and times when they change. A plain number means the same at every size.
- Salt is weighed as `kosherSalt`. The app turns grams into spoons (2.8 g is a teaspoon of the default brand). Season in layers, and say when and why.
- `eaten` is the share that is eaten. Bone-in thighs 0.8, whole chicken 0.68, bone-in short ribs 0.73. Squeezed lemon or lime 0.35. Salt in pasta water about 0.05. Salt in a brine about 0.1. Fat you pour off is taken out. Strained-out onions and herbs 0.1. Everything else counts, all oil and butter included.
- `cookedG` is your best estimate of finished edible weight per serving size: raw meat loses about a quarter, dry pasta and rice gain about 1.3 and 1.8 times their weight, sauces lose what boils off.
- Aim for 450 to 850 kcal and at least 30 g protein a portion where the dish allows. Rich dishes may go higher, and then offer a swap with `lighter: true`.

## Flavor
- At least two `kind: 'taste'` steps, one midway where it is safe and one at the end. Say what it should taste like, and give the fixes in `wrong`: flat means salt, heavy means acid, harsh means fat or a pinch of sugar, dull means fresh herbs or a little heat.
- Never taste anything raw or touched by raw meat, poultry, seafood or egg, until it is cooked through. For whole cuts, taste the sauce or side.
- Browning needs a dry surface, space, and patience: it lets go of the pan when it is ready.
- Every main includes a vegetable, and something bright, crunchy or fresh at the end.
- Batch dishes: `reheat` lines restore the texture and add something fresh that day, always to {temp:leftovers}. `freeze` says what to freeze on day one. Four days in the fridge is the limit, and we say three.

## Food safety
- Never type a food temperature. Use `{temp:key}` for the safe minimum, `{best:key}`, `{lower:key}`, `{pull:key}`, `{pullLower:key}` from `temps.ts`. A lower number always has the safe minimum beside it in the same sentence, labeled, such as "Safe minimum {temp:fish}. Many cooks stop at {lower:fish} for a softer center." Never call the lower one safe. Oven and fryer settings go in `heat.setF`, or `{set:380}` in text.
- Every raw meat, fish or egg has a step with `check: { temp, probe }`. `probe` says where the thermometer goes, or for shrimp, scallops and eggs, where to look.
- Resting may finish steaks and roasts. Never poultry or ground meat.
- Raw poultry: never rinse it, measure spices before touching it, and end its handling with a step `kind: 'wash'` that covers board, knife, bowl, tongs, counter, faucet, handles, phone, and hands last for 20 seconds. Do the same for other raw meat and seafood in fewer words.
- Marinade or a brush that touched raw meat never goes on cooked food. Clean plate and clean tongs for cooked meat.
- Rice left warm grows bacteria that reheating does not kill: chill it within an hour, spread shallow.
- Hot oil: food goes in away from you, dry. Never water on burning fat: lid on, heat off. Wine goes in with the burner turned down or off.

## Research
Compare at least three trusted sources that tested their method, such as Serious Eats, America's Test Kitchen, RecipeTin Eats, King Arthur, Bon Appétit, NYT Cooking, USDA. Work out what they agree on, and why they differ. Write in your own words. List every one in `sources` with the exact page address you read. Never invent an address. `tested` stays `false`.

## Easy staples and shop shortcuts
- `shelf` puts a dish in its own list: `easy`, `tj` for Trader Joe's shortcuts, `costco` for dinners from one rotisserie chicken.
- Rice next to something else, packing, labels and the wash after raw meat are shared steps in `src/data/parts.ts`. Use them instead of writing new ones.
- Food the shop already cooked has aged before you start, so a batch made from it has `keeps: 2` and `label(2)`.
- Bottled sauces and packed foods bring the salt. Add none until after tasting.

## Remixes, in `src/data/remixes/`
A new dinner for one or two from packed portions of a batch dish, in about 20 minutes. It should taste like a different meal, not leftovers with a hat on. `from: { recipe, portions: { 1: 1, 2: 2 } }`, `serves: [1, 2]`, `tag: 'F'`. The parent's calories are added on their own, so `uses` lists only what is new. Name what comes from the box in the text. Reheat to {temp:leftovers} with a `check`. Say in a `wrong` or the text that it must be eaten by the original eat-by day, since a remix does not restart the clock. One source is enough. Same rules for everything else, but aim for 8 to 12 steps.

## Formulas, in `src/data/formulas/`
`satisfies Formula`. A dinner from whatever is there: the same order every time, choices in the `slots`. `make(picks)` returns the steps, built from what was picked: cut sizes, times, order and heat must be right for each choice, so give each option its own small data (cut, minutes, when it goes in). `works` says why the order works, in two or three sentences. Each slot option has a `note` when there is something to know. Raw meat, egg and leftovers get the right check, and raw poultry the wash step, only when picked. Options with leftovers are welcome where they fit. All other rules apply, and `serves` is usually `[1, 2]`.
