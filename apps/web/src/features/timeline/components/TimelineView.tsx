import type { NasaImage } from '@orbita/contracts';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { SegmentedControl } from '../../../shared/ui/SegmentedControl';
import { useTimeline } from '../hooks/useTimeline';
import { TimelineAxis } from './TimelineAxis';
import { TimelineSummary } from './TimelineSummary';

const SCALES = [
  { value: 'year', label: 'Año' },
  { value: 'month', label: 'Mes' },
  { value: 'day', label: 'Día' },
] as const;

interface TimelineViewProps {
  collectionId: string;
  /** Show only the images that have all these tags. */
  tagIds?: string[];
  renderActions?: (image: NasaImage) => ReactNode;
}

export function TimelineView({ collectionId, tagIds = [], renderActions }: TimelineViewProps) {
  const { query, containerRef, scale, setScale, activePeriod, setActivePeriod, jumpTo, onKeyDown } =
    useTimeline(collectionId, tagIds);
  const { currentData, isError, error, refetch } = query;

  return (
    <div ref={containerRef} onKeyDown={onKeyDown} className="flex flex-col gap-4">
      {/* Outside the loading states, so changing the scale does not lose the focus. */}
      <SegmentedControl label="Escala" options={SCALES} value={scale} onChange={setScale} />
      <p className="text-muted text-sm">
        En el Archivo NASA la fecha puede ser la de publicación y no la de captura.
      </p>

      <AsyncContent
        data={currentData}
        isError={isError}
        errorMessage={error ? readApiProblem(error).message : undefined}
        onRetry={() => void refetch()}
        isEmpty={(data) => data.groups.length === 0}
        empty={
          tagIds.length > 0 && currentData && currentData.imageCount > 0 ? (
            <EmptyState
              title="Ninguna imagen tiene todos esos tags"
              description="Quitá algún tag del filtro."
            />
          ) : (
            <EmptyState
              title="Esta colección está vacía"
              description="Guardá imágenes desde la búsqueda."
              action={
                <Link to="/explorar" className="text-accent underline">
                  Explorar las imágenes
                </Link>
              }
            />
          )
        }
      >
        {(data) => (
          <>
            <TimelineSummary
              groups={data.groups}
              scale={data.groupBy}
              activePeriod={activePeriod}
              onJump={jumpTo}
            />
            <TimelineAxis
              groups={data.groups}
              scale={data.groupBy}
              activePeriod={activePeriod}
              onFocusPeriod={setActivePeriod}
              renderActions={renderActions}
            />
          </>
        )}
      </AsyncContent>
    </div>
  );
}
