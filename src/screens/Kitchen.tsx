import { useEffect, useRef } from 'react';
import { salts, type Salt } from '../data/ingredients.ts';
import { tools, type ToolId } from '../data/kitchen.ts';
import { installed, useKept, useReadingPlace } from '../lib/device.ts';
import { save, useSaved } from '../lib/store.ts';
import { Icon } from '../ui/Icon.tsx';
import { Pick } from '../ui/Pick.tsx';
import { ToolList } from '../ui/ToolList.tsx';

/** Opens over the page it came from, so closing it returns to the same place with the same choices. */
export function Kitchen({ onClose }: { onClose: () => void }) {
  const { salt } = useSaved();
  const kept = useKept();
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => box.current?.showModal(), []);
  useReadingPlace(box);
  const ids = Object.keys(tools) as ToolId[];
  const matters = ids.filter(id => 'cookware' in tools[id] || 'workaround' in tools[id]);
  return (
    <dialog ref={box} className="kitchen" aria-label="My kitchen" onClose={onClose}>
      <div>
        <header><button className="round" aria-label="Back" onClick={() => box.current?.close()}><Icon n="back" /></button><h1>My kitchen</h1></header>

        <h2>Your salt</h2>
        <p className="note">A teaspoon of one brand can hold twice as much salt as another. The box says which you have.</p>
        <Pick quiet label="Salt brand" value={salt} options={Object.keys(salts) as Salt[]} show={s => salts[s].name} onPick={s => save({ salt: s })} />

        <h2>What do you have?</h2>
        <p className="note">Match what is in your cupboard to the pictures. “Not sure” counts as not having it, and recipes tell you what to do instead.</p>
        <ToolList ids={matters} />

        <h2>Everything else</h2>
        <ToolList ids={ids.filter(id => !matters.includes(id))} />

        <h2>Your data</h2>
        <p className="note">
          Everything you enter stays on this phone. {installed() ? 'By Heart is on your home screen, which is the safest place for it.' : 'You are in a browser tab, where Safari can clear it after a week without use. Add By Heart to your home screen to keep it.'}
          {kept !== undefined && (kept ? ' The browser has agreed not to clear it.' : ' The browser has not promised to keep it.')}
        </p>
      </div>
    </dialog>
  );
}
