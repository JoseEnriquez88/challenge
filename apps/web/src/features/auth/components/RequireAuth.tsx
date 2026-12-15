import { Navigate, Outlet, useLocation } from 'react-router';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { Spinner } from '../../../shared/ui/Spinner';
import { useSession } from '../hooks/useSession';
import { loginPath } from '../lib/redirect';

/** Route wrapper: sends anonymous visitors to login and brings them back afterwards. */
export function RequireAuth() {
  const { status, retryRestore } = useSession();
  const location = useLocation();

  if (status === 'unknown') return <Spinner label="Comprobando tu sesión" />;

  if (status === 'unavailable') {
    return <ErrorState message="No pudimos comprobar tu sesión." onRetry={retryRestore} />;
  }

  if (status === 'anonymous') {
    return <Navigate to={loginPath(location.pathname + location.search)} replace />;
  }

  return <Outlet />;
}
