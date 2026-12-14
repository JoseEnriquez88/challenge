import { Button } from './Button';

interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export function ErrorState({ message = 'Algo salió mal.', onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-card border-line bg-surface flex flex-col items-center gap-3 border p-6 text-center"
    >
      <p className="text-danger">{message}</p>
      <Button variant="secondary" onClick={onRetry}>
        Reintentar
      </Button>
    </div>
  );
}
