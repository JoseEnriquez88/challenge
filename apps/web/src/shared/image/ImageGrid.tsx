import type { NasaImage } from '@orbita/contracts';
import type { ReactNode } from 'react';
import { ImageCard } from './ImageCard';

interface ImageGridProps {
  images: NasaImage[];
  linkState?: unknown;
  renderActions?: (image: NasaImage) => ReactNode;
}

const GRID = 'grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4';

export function ImageGrid({ images, linkState, renderActions }: ImageGridProps) {
  return (
    <ul className={GRID}>
      {images.map((image) => (
        <li key={image.id} className="grid">
          <ImageCard image={image} linkState={linkState} actions={renderActions?.(image)} />
        </li>
      ))}
    </ul>
  );
}
