import type { ReactNode } from 'react';
import { useLocation } from 'react-router';
import { loginPath, useSession } from '../features/auth';
import { LinkButton } from '../shared/ui/Button';
import { EmptyState } from '../shared/ui/EmptyState';
import { ErrorState } from '../shared/ui/ErrorState';
import { Spinner } from '../shared/ui/Spinner';

/** A part of a public page that needs a session. A whole route uses `RequireAuth`. */
export function SessionOnly({ title, children }: { title: string; children: ReactNode }) {
  const { status, retryRestore } = useSession();
  const location = useLocation();

  if (status === 'authenticated') return children;
  if (status === 'unknown') return <Spinner label="Comprobando tu sesión" />;
  if (status === 'unavailable') {
    return <ErrorState message="No pudimos comprobar tu sesión." onRetry={retryRestore} />;
  }

  return (
    <EmptyState
      title={title}
      action={
        <LinkButton to={loginPath(location.pathname + location.search)}>Iniciar sesión</LinkButton>
      }
    />
  );
}
