import { useEffect, useRef, type ReactNode } from 'react';

interface Props { title: string; button: string; onClose: () => void; children: ReactNode; /** The main choice is inside the panel, so its closing button steps back */ quiet?: boolean }

/** A panel over the page. Focus starts on the title, so a long one opens at its top. */
export function Sheet({ title, button, onClose, children, quiet }: Props) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => box.current?.showModal(), []);
  const close = () => box.current?.close();
  return (
    <dialog ref={box} className="sheet" aria-label={title} onClose={onClose} onClick={e => e.target === box.current && close()}>
      <div>
        <h2 tabIndex={-1} autoFocus>{title}</h2>
        {children}
        <button className={quiet ? 'quiet wide-button' : 'primary'} onClick={close}>{button}</button>
      </div>
    </dialog>
  );
}
