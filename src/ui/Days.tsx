import { dish } from '../data/dishes.ts';
import { dayName, iso, plus, shortDate } from '../lib/plan.ts';
import { useSaved } from '../lib/store.ts';
import { Sheet } from './Sheet.tsx';

/** Picks a day for a meal. A day that has something already can hold both. */
export function Days({ title, value, onPick, onRemove, onClose }: { title: string; value?: string; onPick: (date: string) => void; onRemove?: () => void; onClose: () => void }) {
  const { plan } = useSaved();
  const days = Array.from({ length: 7 }, (_, i) => plus(iso(), i));
  return (
    <Sheet title={title} button="Cancel" quiet onClose={onClose}>
      <ul className="days">
        {[...days, ''].map(date => (
          <li key={date}>
            <button aria-pressed={date === value} onClick={() => onPick(date)}>
              <b>{date ? dayName(date) : 'Soon, no day yet'}</b>
              <small>{date && shortDate(date)}</small>
              <span>{date && plan.filter(p => p.date === date).map(p => dish(p.recipe)?.name ?? p.text).join(', ')}</span>
            </button>
          </li>
        ))}
      </ul>
      <label className="field">Another date <input type="date" min={iso()} onChange={e => e.target.value.length === 10 && e.target.value >= iso() && onPick(e.target.value)} /></label>
      {onRemove && <button className="plain" onClick={onRemove}>Take it off the plan</button>}
    </Sheet>
  );
}
