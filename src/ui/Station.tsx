import type { Burner, Heat } from '../data/types.ts';
import { heatOf, ofF } from '../lib/recipe.ts';

const BURNERS: Record<Burner, [x: number, y: number, r: number]> = {
  'back-left': [20, 17, 8], 'back-right': [80, 17, 8], center: [50, 30, 6], 'front-left': [20, 43, 9], 'front-right': [80, 43, 11],
};

/** A small picture of the real appliance, showing which part is on and how hot. */
export function Station({ heat }: { heat: Heat }) {
  if (heat.on === 'fryer') {
    return (
      <div className="station drawers">
        {(['left', 'right'] as const).map(side => {
          const d = heat[side];
          return (
            <div key={side} className={d ? `drawer hot h${ofF(d.setF)}` : 'drawer'}>
              <small>{side === 'left' ? 'Left' : 'Right'} drawer</small>
              {d ? <><b>{d.setF}°F</b><span>{d.food}</span></> : <span>Off</span>}
            </div>
          );
        })}
      </div>
    );
  }
  if (heat.on === 'oven') {
    return <div className={`station single hot h${heatOf(heat)}`}><small>Oven</small><b>{heat.setF}°F</b></div>;
  }
  return (
    <div className="station range">
      <svg viewBox="0 0 100 60" aria-hidden="true">
        <rect x="1" y="1" width="98" height="58" rx="7" />
        {Object.entries(BURNERS).map(([k, [x, y, r]]) => (
          <circle key={k} cx={x} cy={y} r={r} className={k === heat.burner ? `lit h${heatOf(heat)}` : ''} />
        ))}
      </svg>
      <div><small>{heat.burner.replace('-', ' ')} burner</small><b>{heat.level}</b><span>{heat.flame}</span></div>
    </div>
  );
}
