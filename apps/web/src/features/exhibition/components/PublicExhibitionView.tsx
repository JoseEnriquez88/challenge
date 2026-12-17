import { Link, useLocation, useNavigate } from 'react-router';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { usePageTitle } from '../../../shared/hooks/usePageTitle';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { Button, LinkButton } from '../../../shared/ui/Button';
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
          <TourHeader title={exhibition!.title} />
          <ExhibitionTour exhibition={exhibition!} fullScreen className="flex-1" />
        </>
      )}
    </AsyncContent>
  );
}

/** Stays in view during the whole tour: where one is and how to leave. */
function TourHeader({ title }: { title: string }) {
  const navigate = useNavigate();
  // The first entry of a visit has nothing behind it inside the app, as with a shared link.
  const cameFromApp = useLocation().key !== 'default';

  return (
    <header className="border-line flex items-center gap-3 border-b px-4 py-2">
      {cameFromApp ? (
        <Button variant="secondary" onClick={() => void navigate(-1)}>
          Volver
        </Button>
      ) : (
        <LinkButton variant="secondary" to="/">
          Ir al inicio
        </LinkButton>
      )}
      <p className="min-w-0 flex-1 truncate font-medium">{title}</p>
      <Link to="/" className="font-bold">
        Órbita
      </Link>
    </header>
  );
}
