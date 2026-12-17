import type { CollectionSummary } from '@orbita/contracts';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { imagesLabel } from '../../../shared/image/imagesLabel';
import { SafeImage } from '../../../shared/image/SafeImage';

interface CollectionCardProps {
  collection: CollectionSummary;
  actions?: ReactNode;
}

export function CollectionCard({ collection, actions }: CollectionCardProps) {
  return (
    <article className="rounded-card border-line bg-surface flex flex-col overflow-hidden border">
      <Link to={`/colecciones/${collection.id}`} className="flex grow flex-col">
        <Cover thumbnails={collection.thumbnails} />
        <span className="flex flex-col gap-1 p-3">
          <span className="font-medium break-words">{collection.name}</span>
          <span className="text-muted text-sm">{imagesLabel(collection.imageCount)}</span>
        </span>
      </Link>
      {actions && <div className="flex flex-wrap gap-2 p-3 pt-0">{actions}</div>}
    </article>
  );
}

/** Up to four thumbnails. They are decoration: the name already identifies the collection. */
function Cover({ thumbnails }: { thumbnails: string[] }) {
  if (thumbnails.length === 0) {
    return (
      <span className="bg-line text-muted flex aspect-square items-center justify-center text-sm">
        Sin imágenes
      </span>
    );
  }

  return (
    <span className={`grid aspect-square ${thumbnails.length > 1 ? 'grid-cols-2' : ''}`}>
      {thumbnails.map((url) => (
        <SafeImage key={url} src={url} alt="" loading="lazy" className="size-full object-cover" />
      ))}
    </span>
  );
}
