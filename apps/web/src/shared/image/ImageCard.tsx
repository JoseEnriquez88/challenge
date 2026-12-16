import type { NasaImage } from '@orbita/contracts';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { formatDate } from './formatDate';
import { SafeImage } from './SafeImage';

interface ImageCardProps {
  image: NasaImage;
  /** Travels with the link, so the detail page can lead back to the same results. */
  linkState?: unknown;
  /** Slot for whatever the page wants to offer over an image. */
  actions?: ReactNode;
}

export function ImageCard({ image, linkState, actions }: ImageCardProps) {
  return (
    <article className="rounded-card border-line bg-surface flex flex-col overflow-hidden border">
      <Link to={`/imagenes/${image.id}`} state={linkState} className="flex grow flex-col">
        <SafeImage
          src={image.thumbUrl}
          alt={image.title}
          loading="lazy"
          className="aspect-square w-full object-cover"
        />
        <span className="flex flex-col gap-1 p-3">
          <span className="line-clamp-2 text-sm font-medium">{image.title}</span>
          <span className="text-muted text-xs">
            {image.takenAt ? formatDate(image.takenAt) : 'Sin fecha'}
            {image.sol !== null && ` · Sol ${image.sol}`}
          </span>
        </span>
      </Link>
      {actions && <div className="flex flex-wrap gap-2 p-3 pt-0">{actions}</div>}
    </article>
  );
}
