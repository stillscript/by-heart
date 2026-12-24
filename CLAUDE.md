# By Heart

A cooking app for one beginner cook. The goal is a home cook who cooks every day and needs the app less. When two choices are close, pick the one that teaches more.

## Priorities
1. Food safety and never losing saved data.
2. Food that tastes great.
3. Design: every screen composed for every way of holding the phone. Cut features before polish.
4. As little code as possible. Aim for under 2,000 lines of TypeScript, not counting recipe data.

## Writing
Plain and direct. No cheerleading, no unexplained cooking terms, no em dashes, no emoji. This repo is public: no names, family or location.

## Food rules
- Food temperatures live only in `src/data/temps.ts`. Refer to them as `{temp:key}` or by `check`. Appliance settings go in `heat.setF`.
- Show the safe minimum and any lower preference side by side, labeled. Never call the lower one safe. No relying on carryover for poultry or ground meat.
- Every heat step has a cue. Times guide, cues decide. Never "cook until done".
- At least two taste steps, never of anything raw or touched by raw meat, seafood or egg.
- Raw poultry ends with a wash step. Never rinse chicken. Measure spices before touching raw meat.
- Oven recipes: "Empty the oven completely" is its own step before preheating. Never move a hot rack.
- Nonstick never goes on high heat or preheats empty. No acid in bare aluminum. No cookware is assumed owned: "not sure" means no.
- Batch dishes (B) end with pack-away: shallow boxes, fridge within 2 hours, eat-by day.
- Grams lead. Small salt and spice amounts go by spoon. Scaling to 1, 2 and 4 is written out, including pans, rounds and times.
- Compare three sources, write in our own words, list them. Someone other than the writer checks safety. Recipes stay `tested: false` until they have been cooked for real.
- Calories come from ingredient weights and USDA values, never a typed total. Unknown is `null`, never 0.
- `scripts/check.ts` fails the build when recipe data breaks these. Extend it with each new rule.
- `scripts/store.test.ts` covers saved data, `scripts/plan.test.ts` covers shopping, raw food dates and suggestions.

## Code rules
- React is the only runtime dependency (with react-dom). Ask before adding another. No backend, no accounts.
- One typed data file per dish, remix or formula. How to write one: `docs/dishes.md`. Adding a dish never touches app code.
- Saved data is versioned in `src/lib/store.ts`. Changing its shape needs a migration and a test. An update must never wipe data.
- Other apps share this web address. Every key, database and cache starts with `byheart`. Never call `localStorage.clear()`.
- The text for Tally keeps `"app":"mise"`.
- Folding fires a resize with no reload. Step, timers and scroll must survive it. No `100vh`, `screen.width` or user-agent checks.
- Tap targets: 48px, or 64px in cook mode. Step text at least 28px. Contrast at least 4.5:1.
- The recipe page is plain: the dish name is a label of one or two lines, never a banner. Ingredients start on the first screen.
- Four places, always labeled: Week, Recipes, Shop, Kitchen. A recipe and cook mode cover them. Every dish row looks and works the same (`src/ui/Dish.tsx`).
- Heat colors only for burners, ovens and timers. No gradients, no cards inside cards.
- Photos are free-license, opened and checked against the recipe, and credited. No match means no photo, just the title.

## Working
`npm run dev`, `npm run build` (runs all checks). Pushing to `main` deploys to GitHub Pages.

Build straight through to a finished version, then report once. Don't ask the cook to test piece by piece. Before each release: a food safety checker who didn't write the dishes, a design review at every screen size in light and dark, someone standing in for the cook who uses the real app from planning to pack-away, and a pass that removes code. Only a real iPhone can confirm sound, screen staying on, install, folding and the clipboard, so say those are unconfirmed.
