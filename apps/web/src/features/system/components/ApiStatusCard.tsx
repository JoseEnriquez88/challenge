import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { Skeleton } from '../../../shared/ui/Skeleton';
import { useGetHealthQuery } from '../api';

export function ApiStatusCard() {
  const { data, isError, refetch } = useGetHealthQuery();

  return (
    <section
      aria-labelledby="api-status-title"
      className="rounded-card border-line bg-surface border p-6"
    >
      <h2 id="api-status-title" className="text-muted mb-2 text-sm">
        Estado de la API
      </h2>
      <AsyncContent
        data={data}
        isError={isError}
        onRetry={() => void refetch()}
        loading={<Skeleton className="h-7 w-40" />}
        errorMessage="La API no responde."
      >
        {() => <p className="text-lg font-semibold">En línea</p>}
      </AsyncContent>
    </section>
  );
}
