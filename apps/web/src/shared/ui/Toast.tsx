import { createContext, type ReactNode, use, useCallback, useRef, useState } from 'react';

const DURATION_MS = 5000;

type ShowToast = (message: string) => void;

const ToastContext = createContext<ShowToast | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);
  const nextId = useRef(0);

  const showToast = useCallback<ShowToast>((message) => {
    const id = nextId.current++;
    setToasts((current) => [...current, { id, message }]);
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, DURATION_MS);
  }, []);

  return (
    <ToastContext value={showToast}>
      {children}
      {/* Always rendered, so screen readers announce what is added to it. */}
      <div role="status" className="fixed inset-x-4 bottom-4 flex flex-col items-center gap-2">
        {toasts.map((toast) => (
          <p key={toast.id} className="rounded-card border-line bg-surface border px-4 py-3">
            {toast.message}
          </p>
        ))}
      </div>
    </ToastContext>
  );
}

export function useToast(): ShowToast {
  const showToast = use(ToastContext);
  if (!showToast) throw new Error('useToast needs a ToastProvider');
  return showToast;
}
