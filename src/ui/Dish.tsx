import type { ReactNode } from 'react';
import { photos } from '../data/photos.ts';
import type { Choice, Dish } from '../data/types.ts';
import { facts, usual } from '../lib/plan.ts';
import { useOwnPhoto } from '../lib/photos.ts';
import { useSaved } from '../lib/store.ts';

/** Your own latest photo first, then a checked stock photo, then nothing. */
export function usePhoto(d?: Dish) {
  const { cooked } = useSaved();
  const own = useOwnPhoto(cooked.findLast(c => c.recipe === d?.id && c.photo)?.id);
  return own ?? (d && photos[d.id]?.src);
}

/** The same dish row everywhere: name, the grey facts line, a small photo if there is one. */
export function DishRow({ d, choice, note, href, onPick, children }: { d: Dish; choice?: Choice; note?: ReactNode; href?: string; onPick?: () => void; children?: ReactNode }) {
  const s = useSaved();
  const photo = usePhoto(d);
  const face = <><span><b>{d.name}</b><small>{facts(d, choice ?? usual(d, s))}</small>{note && <small className="said">{note}</small>}</span>{photo && <img src={photo} alt="" />}</>;
  return <li className="row">{onPick ? <button className="open" onClick={onPick}>{face}</button> : <a className="open" href={href ?? `#/dish/${d.id}`}>{face}</a>}{children}</li>;
}
