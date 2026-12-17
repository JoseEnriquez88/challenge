import { MAX_COMPARED_IMAGES, MIN_COMPARED_IMAGES } from '@orbita/contracts';
import { Link, useLocation, useSearchParams } from 'react-router';
import { loginPath, useSession } from '../features/auth';
import { ComparisonView, parseComparedIds } from '../features/comparison';
import { EmptyState } from '../shared/ui/EmptyState';

export default function ComparePage() {
  const [params] = useSearchParams();
  const location = useLocation();
  const { status, retryRestore } = useSession();
  const ids = parseComparedIds(params.get('ids'));

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold sm:text-3xl">Comparar</h1>
      {ids ? (
        <ComparisonView
          ids={ids}
          loginHref={
            status === 'anonymous' ? loginPath(location.pathname + location.search) : undefined
          }
          ready={status === 'authenticated'}
          onRetrySession={status === 'unavailable' ? retryRestore : undefined}
        />
      ) : (
        <EmptyState
          title="No hay imágenes para comparar"
          description={`Elegí de ${MIN_COMPARED_IMAGES} a ${MAX_COMPARED_IMAGES} imágenes.`}
          action={
            <Link to="/explorar" className="text-accent underline">
              Explorar las imágenes
            </Link>
          }
        />
      )}
    </div>
  );
}
