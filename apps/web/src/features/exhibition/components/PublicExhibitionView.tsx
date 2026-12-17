import { Link } from 'react-router';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { usePageTitle } from '../../../shared/hooks/usePageTitle';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { useGetPublicExhibitionQuery } from '../api';
import { ExhibitionTour } from './ExhibitionTour';

export function PublicExhibitionView({ slug }: { slug: string }) {
  const { currentData, isError, error, refetch } = useGetPublicExhibitionQuery(slug);
  usePageTitle(currentData?.title);

  return (
    <AsyncContent
      data={currentData}
      isError={isError}
      errorMessage={error ? readApiProblem(error).message : undefined}
      onRetry={() => void refetch()}
      isEmpty={(exhibition) => exhibition === null}
      empty={
        <EmptyState
          title="Esta exhibición no está disponible"
          description="El enlace no existe o su autor la retiró."
          action={
            <Link to="/" className="text-accent underline">
              Ir a Órbita
            </Link>
          }
        />
      }
    >
      {(exhibition) => (
        <>
          <Link to="/" className="self-start px-4 py-2 font-bold">
            Órbita
          </Link>
          <ExhibitionTour exhibition={exhibition!} fullScreen className="flex-1" />
        </>
      )}
    </AsyncContent>
  );
}
