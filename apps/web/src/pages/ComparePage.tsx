import { MAX_COMPARED_IMAGES, MIN_COMPARED_IMAGES } from '@orbita/contracts';
import { Link, useSearchParams } from 'react-router';
import { ComparisonView, parseComparedIds } from '../features/comparison';
import { EmptyState } from '../shared/ui/EmptyState';
import { useAiPanelSession } from './useAiPanelSession';

export default function ComparePage() {
  const [params] = useSearchParams();
  const session = useAiPanelSession();
  const ids = parseComparedIds(params.get('ids'));

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold sm:text-3xl">Comparar</h1>
      {ids ? (
        <ComparisonView ids={ids} {...session} />
      ) : (
        <EmptyState
          title="No hay imágenes para comparar"
          description={`Elige de ${MIN_COMPARED_IMAGES} a ${MAX_COMPARED_IMAGES} imágenes.`}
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
