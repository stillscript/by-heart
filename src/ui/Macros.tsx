import type { Nutrition } from '../data/ingredients.ts';

/** Calories large, then the three that matter, in the order Tally uses. */
export function Macros({ n, note, exact }: { n: Nutrition; note: string; exact?: boolean }) {
  const g = (v: number | null, step = 1) => (v === null ? '?' : Math.round(v / step) * step);
  return (
    <div className="macros">
      <p>{note}</p>
      <dl>
        <div><dt>kcal</dt><dd>{g(n.kcal, exact ? 1 : 10)}</dd></div>
        <div><dt>Protein</dt><dd>{g(n.p)} g</dd></div>
        <div><dt>Carbs</dt><dd>{g(n.c)} g</dd></div>
        <div><dt>Fat</dt><dd>{g(n.f)} g</dd></div>
      </dl>
    </div>
  );
}
