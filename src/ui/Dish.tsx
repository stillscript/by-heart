import type { ReactNode } from 'react';
import { photos } from '../data/photos.ts';
import { dishes } from '../data/dishes.ts';
import type { Dish } from '../data/types.ts';
import { facts, iso, shortDate, usual } from '../lib/plan.ts';
import { useOwnPhoto } from '../lib/photos.ts';
import { useSaved, type Cooked } from '../lib/store.ts';

/** Your own latest photo first, then a checked stock photo, then nothing. For one cooked meal, only its own. */
export function usePhoto(d: Dish, meal?: Cooked) {
  const { cooked } = useSaved();
  const own = useOwnPhoto((meal ?? cooked.findLast(c => c.recipe === d.id && c.photo))?.id);
  return own ?? (meal ? undefined : photos[d.id]?.src);
}

/** The same row everywhere, for a dish or one cooked `meal`: name, a grey line, a small photo if there is one. `using` picks what is in the kitchen. */
export function DishRow({ d, meal, using, note, onPick, children }: { d: Dish; meal?: Cooked; using?: boolean; note?: ReactNode; onPick?: () => void; children?: ReactNode }) {
  const s = useSaved();
  const photo = usePhoto(d, meal);
  const line = meal ? `${shortDate(iso(meal.at))}${meal.rating === 'love' ? ', loved it' : ''}` : facts(d, usual(d, s, using ? s.using : []));
  const face = <><span><b>{d.name}</b><small>{line}</small>{note && <small className="said">{note}</small>}</span>{photo && <img src={photo} alt="" />}</>;
  return <li className="row">{onPick ? <button className="open" onClick={onPick}>{face}</button> : <a className="open" href={meal ? `#/meal/${meal.id}` : `#/dish/${d.id}${using ? '/use' : ''}`}>{face}</a>}{children}</li>;
}

/** The dinners that leftovers of this dish can turn into. */
export function Remixes({ of }: { of: string }) {
  const list = dishes.filter(d => d.from?.recipe === of);
  return list.length > 0 && <details className="more-of"><summary>Make it into something new</summary><ul>{list.map(d => <DishRow key={d.id} d={d} />)}</ul></details>;
}
