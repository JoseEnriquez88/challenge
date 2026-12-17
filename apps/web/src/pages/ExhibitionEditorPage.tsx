import { Link, useParams } from 'react-router';
import { useGetCollectionQuery } from '../features/collections';
import { ExhibitionEditor } from '../features/exhibition';
import { readApiProblem } from '../shared/api/apiProblem';
import { AsyncContent } from '../shared/ui/AsyncContent';

export default function ExhibitionEditorPage() {
  const { id = '' } = useParams();
  const { currentData, isError, error, refetch } = useGetCollectionQuery({ id, tagIds: [] });

  return (
    <div className="flex flex-col gap-4">
      <Link to={`/colecciones/${id}`} className="text-accent self-start">
        ← Volver a la colección
      </Link>
      <AsyncContent
        data={currentData}
        isError={isError}
        errorMessage={error ? readApiProblem(error).message : undefined}
        onRetry={() => void refetch()}
      >
        {(collection) => (
          <>
            <h1 className="text-2xl font-bold break-words sm:text-3xl">
              Exhibición de {collection.name}
            </h1>
            <ExhibitionEditor
              key={collection.id}
              collectionId={collection.id}
              images={collection.items.map((item) => item.image)}
            />
          </>
        )}
      </AsyncContent>
    </div>
  );
}
