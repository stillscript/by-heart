interface Props<T> { label: string; value?: T; options: readonly T[]; show: (v: T) => string; onPick: (v: T) => void; quiet?: boolean }

/** A row of choices where one is on. `quiet` keeps the label for screen readers only. */
export const Pick = <T extends string | number>({ label, value, options, show, onPick, quiet }: Props<T>) => (
  <fieldset className="pick">
    <legend className={quiet ? 'unseen' : ''}>{label}</legend>
    {options.map(o => <button key={o} aria-pressed={o === value} onClick={() => onPick(o)}>{show(o)}</button>)}
  </fieldset>
);
