import {
  createContext,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

const DURATION_MS = 5000;

type ShowToast = (message: string) => void;

interface Toast {
  id: number;
  message: string;
}

const ToastContext = createContext<ShowToast | null>(null);
const DialogRegionContext = createContext<{
  toasts: Toast[];
  /** Says that a dialog is showing the toasts. Returns how to take it back. */
  register: () => () => void;
} | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [openDialogs, setOpenDialogs] = useState(0);
  const nextId = useRef(0);

  const showToast = useCallback<ShowToast>((message) => {
    const id = nextId.current++;
    setToasts((current) => [...current, { id, message }]);
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, DURATION_MS);
  }, []);

  const register = useCallback(() => {
    setOpenDialogs((count) => count + 1);
    return () => setOpenDialogs((count) => count - 1);
  }, []);

  return (
    <ToastContext value={showToast}>
      <DialogRegionContext value={{ toasts, register }}>{children}</DialogRegionContext>
      <Region toasts={openDialogs > 0 ? [] : toasts} />
    </ToastContext>
  );
}

/**
 * A modal dialog covers the rest of the page, so while one is open the toasts are shown
 * inside it.
 */
export function DialogToasts() {
  const region = use(DialogRegionContext);
  const register = region?.register;

  useEffect(() => register?.(), [register]);

  return region && <Region toasts={region.toasts} />;
}

/** Always rendered, so screen readers announce what is added to it. */
function Region({ toasts }: { toasts: Toast[] }) {
  return (
    <div role="status" className="fixed inset-x-4 bottom-4 flex flex-col items-center gap-2">
      {toasts.map((toast) => (
        <p
          key={toast.id}
          className="rounded-card border-accent bg-surface text-ink border px-4 py-3"
        >
          {toast.message}
        </p>
      ))}
    </div>
  );
}

export function useToast(): ShowToast {
  const showToast = use(ToastContext);
  if (!showToast) throw new Error('useToast needs a ToastProvider');
  return showToast;
}
