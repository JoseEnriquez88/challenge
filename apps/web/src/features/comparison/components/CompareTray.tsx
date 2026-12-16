import { MAX_COMPARED_IMAGES, MIN_COMPARED_IMAGES } from '@orbita/contracts';
import { useLocation } from 'react-router';
import { Button, LinkButton } from '../../../shared/ui/Button';
import { useCompareTray } from '../hooks/useCompareTray';
import { comparisonPath } from '../lib/comparisonUrl';
import { TrayThumbnail } from './TrayThumbnail';

/** Stays at the bottom of the window while there is something chosen. */
export function CompareTray() {
  const { ids, remove, clear } = useCompareTray();
  const { pathname } = useLocation();

  // The comparison itself already shows the images.
  if (ids.length === 0 || pathname === '/comparar') return null;

  return (
    <aside
      aria-label="Imágenes para comparar"
      className="border-line bg-surface sticky bottom-0 mt-auto border-t"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
        <ul className="flex flex-wrap gap-2">
          {ids.map((id, index) => (
            <TrayThumbnail key={id} id={id} place={index + 1} onRemove={() => remove(id)} />
          ))}
        </ul>
        <p role="status" className="text-muted text-sm">
          {ids.length} de {MAX_COMPARED_IMAGES}
        </p>
        <div className="ml-auto flex gap-2">
          <Button variant="secondary" onClick={clear}>
            Vaciar
          </Button>
          {ids.length >= MIN_COMPARED_IMAGES ? (
            <LinkButton to={comparisonPath(ids)}>Ver comparación</LinkButton>
          ) : (
            <Button disabled>Elegí otra</Button>
          )}
        </div>
      </div>
    </aside>
  );
}
