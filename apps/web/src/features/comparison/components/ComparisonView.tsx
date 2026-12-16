import { readApiProblem } from '../../../shared/api/apiProblem';
import type { AiPanelSession } from '../../../shared/ui/AiPanel';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { Skeleton } from '../../../shared/ui/Skeleton';
import { useGetComparedImagesQuery } from '../api';
import { AnalysisPanel } from './AnalysisPanel';
import { ImageSlider } from './ImageSlider';
import { MetadataTable } from './MetadataTable';
import { SideBySide } from './SideBySide';

export function ComparisonView({ ids, ...session }: AiPanelSession & { ids: string[] }) {
  const { currentData, isError, error, refetch } = useGetComparedImagesQuery(ids);

  return (
    <AsyncContent
      data={currentData}
      isError={isError}
      errorMessage={error ? readApiProblem(error).message : undefined}
      onRetry={() => void refetch()}
      loading={<Skeleton className="h-96 w-full" />}
    >
      {({ items }) => {
        const [first, second] = items;

        return (
          <div className="flex flex-col gap-6">
            <SideBySide images={items} />
            {items.length === 2 && first && second && (
              <section aria-labelledby="slider-title" className="flex flex-col gap-2">
                <h2 id="slider-title" className="text-lg font-bold">
                  Superponer
                </h2>
                <ImageSlider
                  left={{ src: first.mediumUrl, alt: first.title }}
                  right={{ src: second.mediumUrl, alt: second.title }}
                />
              </section>
            )}
            <MetadataTable images={items} />
            {/* A new set of images starts without the previous analysis. */}
            <AnalysisPanel key={ids.join(',')} images={items} {...session} />
          </div>
        );
      }}
    </AsyncContent>
  );
}
