interface Props<T> { label: string; value?: T; options: readonly T[]; show?: (v: T) => string; onPick: (v: T) => void; quiet?: boolean }

/** A row of choices where one is on. `quiet` keeps the label for screen readers only. */
export const Pick = <T extends string | number>({ label, value, options, show = String, onPick, quiet }: Props<T>) => (
  <fieldset className="pick">
    <legend className={quiet ? 'unseen' : ''}>{label}</legend>
    {options.map(o => <button key={o} aria-pressed={o === value} onClick={() => onPick(o)}>{show(o)}</button>)}
  </fieldset>
);

/** Choices where several can be on, up to `max`. The oldest one goes when a new one would be too many. */
export const Chips = <T extends string>({ label, value, options, show, onPick, max = 99 }: { label: string; value: readonly T[]; options: readonly T[]; show: (v: T) => string; onPick: (v: T[]) => void; max?: number }) => (
  <fieldset className="chips">
    <legend>{label}</legend>
    {options.map(o => {
      const on = value.includes(o);
      return <button key={o} aria-pressed={on} onClick={() => onPick(on ? value.filter(x => x !== o) : [...value, o].slice(-max))}>{show(o)}</button>;
    })}
  </fieldset>
);
