import { type NasaImage, ROVER_CAMERAS } from '@orbita/contracts';
import type { ReactNode } from 'react';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { formatDate } from '../../../shared/image/formatDate';
import { SafeImage } from '../../../shared/image/SafeImage';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { Skeleton } from '../../../shared/ui/Skeleton';
import { useGetImageQuery } from '../api';

interface ImageDetailProps {
  id: string;
  renderActions?: (image: NasaImage) => ReactNode;
  /** Shown under the NASA data, as its own block. */
  renderPanel?: (image: NasaImage) => ReactNode;
}

export function ImageDetail({ id, renderActions, renderPanel }: ImageDetailProps) {
  const { currentData, isError, error, refetch } = useGetImageQuery(id);

  return (
    <AsyncContent
      data={currentData}
      isError={isError}
      errorMessage={error ? readApiProblem(error).message : undefined}
      onRetry={() => void refetch()}
      loading={<Skeleton className="h-96 w-full" />}
    >
      {(image) => (
        <Detail image={image} actions={renderActions?.(image)} panel={renderPanel?.(image)} />
      )}
    </AsyncContent>
  );
}

interface DetailProps {
  image: NasaImage;
  actions?: ReactNode;
  panel?: ReactNode;
}

function Detail({ image, actions, panel }: DetailProps) {
  const camera = image.rover
    ? (ROVER_CAMERAS[image.rover].find((item) => item.id === image.camera)?.name ?? image.camera)
    : image.camera;

  const metadata = [
    ['Fecha', image.takenAt && formatDate(image.takenAt)],
    ['Misión', image.mission],
    ['Rover', image.rover && (image.rover === 'curiosity' ? 'Curiosity' : 'Perseverance')],
    ['Cámara', camera],
    ['Sol', image.sol?.toString()],
    ['Crédito', image.credit],
    ['Identificador', image.sourceId],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <article className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <SafeImage
        key={image.id}
        src={image.mediumUrl}
        alt={image.title}
        className="rounded-card bg-surface max-h-[80dvh] min-h-64 w-full object-contain"
      />
      <div className="flex min-w-0 flex-col gap-4">
        <h1 className="text-2xl font-bold">{image.title}</h1>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        {image.description && <p className="whitespace-pre-line">{image.description}</p>}
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          {metadata.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-muted">{label}</dt>
              <dd className="break-words">{value}</dd>
            </div>
          ))}
        </dl>
        <a
          href={image.originalUrl}
          target="_blank"
          rel="noreferrer"
          className="text-accent underline"
        >
          Ver la imagen original
        </a>
        {panel}
      </div>
    </article>
  );
}
