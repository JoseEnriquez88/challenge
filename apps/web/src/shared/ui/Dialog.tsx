import { createContext, type ReactNode, use, useEffect, useId, useRef } from 'react';
import { DialogToasts } from './Toast';

const TitleIdContext = createContext('');

interface DialogProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

/** The native dialog element handles focus trapping and the Escape key. */
function Root({ open, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby={titleId}
      className="rounded-card border-line bg-surface text-ink m-auto w-[min(90vw,32rem)] border p-6 backdrop:bg-black/70"
    >
      <TitleIdContext value={titleId}>
        {open && (
          <>
            {children}
            <DialogToasts />
          </>
        )}
      </TitleIdContext>
    </dialog>
  );
}

function Title({ children }: { children: ReactNode }) {
  return (
    <h2 id={use(TitleIdContext)} className="text-lg font-semibold">
      {children}
    </h2>
  );
}

function Body({ children }: { children: ReactNode }) {
  return <div className="text-muted mt-3">{children}</div>;
}

function Actions({ children }: { children: ReactNode }) {
  return <div className="mt-6 flex flex-wrap justify-end gap-3">{children}</div>;
}

export const Dialog = Object.assign(Root, { Title, Body, Actions });
