import { Navigate, Outlet, useSearchParams } from 'react-router';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { Spinner } from '../../../shared/ui/Spinner';
import { useSession } from '../hooks/useSession';
import { safeNextPath } from '../lib/redirect';

/**
 * Route wrapper for login and registration. While the session is being recovered it shows
 * a spinner, so a person who is already signed in never sees the form flash by.
 */
export function GuestOnly() {
  const { status, retryRestore } = useSession();
  const [params] = useSearchParams();

  if (status === 'unknown') return <Spinner label="Comprobando tu sesión" />;

  if (status === 'unavailable') {
    return <ErrorState message="No pudimos comprobar tu sesión." onRetry={retryRestore} />;
  }

  if (status === 'authenticated') {
    return <Navigate to={safeNextPath(params.get('next'))} replace />;
  }

  return <Outlet />;
}
