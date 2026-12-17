import { ErrorState } from '../../../shared/ui/ErrorState';
import { Spinner } from '../../../shared/ui/Spinner';
import { useSession } from '../hooks/useSession';

/** What stands in place of a screen while it is not known whether there is a session. */
export function SessionPending({ status }: { status: 'unknown' | 'unavailable' }) {
  const { retryRestore } = useSession();

  if (status === 'unknown') return <Spinner label="Comprobando tu sesión" />;

  return <ErrorState message="No pudimos comprobar tu sesión." onRetry={retryRestore} />;
}
