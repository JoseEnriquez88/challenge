import { ErrorState } from '../../../shared/ui/ErrorState';
import { useServerStatus } from '../hooks/useServerStatus';

export function ServerStatusNotice() {
  const { status, retry } = useServerStatus();

  if (status === 'unavailable') {
    return <ErrorState message="No pudimos conectar con el servidor." onRetry={retry} />;
  }

  return (
    <div role="status">
      {status === 'waking' && (
        <p className="rounded-card border-line bg-surface border p-4">
          El servidor está iniciando. Puede tardar cerca de un minuto.
        </p>
      )}
    </div>
  );
}
