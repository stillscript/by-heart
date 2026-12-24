import { tools, type ToolId } from '../data/kitchen.ts';
import { save, useSaved, type Owned, type Saved } from '../lib/store.ts';
import { Pick } from './Pick.tsx';
import { ToolPic } from './ToolPic.tsx';

const LABEL: Record<Owned | 'unsure', string> = { yes: 'Have it', no: 'Don’t', unsure: 'Not sure' };

/** What to do without a tool. Undefined when it is owned, or when nothing depends on it. */
export function workaround(id: ToolId, owned: Saved['tools']): string | undefined {
  const t = tools[id];
  return owned[id] !== 'yes' && 'workaround' in t ? t.workaround : undefined;
}

/** Each tool with its picture and how to recognize it. Asks about owning it only when the answer changes something. */
export function ToolList({ ids }: { ids: ToolId[] }) {
  const { tools: owned } = useSaved();
  return (
    <ul className="tools">
      {ids.map(id => {
        const t = tools[id];
        const instead = workaround(id, owned);
        return (
          <li key={id}>
            <ToolPic id={id} />
            <div>
              <b>{t.name}</b>
              <small>{t.spot}</small>
              {instead && <small className="instead">Without one: {instead}</small>}
              {('cookware' in t || 'workaround' in t) && (
                <Pick quiet label={`Do you own this: ${t.name}`} value={owned[id] ?? 'unsure'} options={['yes', 'no', 'unsure'] as const} show={v => LABEL[v]}
                  onPick={v => save({ tools: { ...owned, [id]: v === 'unsure' ? undefined : v } })} />
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
