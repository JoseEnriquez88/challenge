import type { CollectionDetail, NasaImage } from '@orbita/contracts';
import { type ReactNode, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { ImageCard } from '../../../shared/image/ImageCard';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { Button } from '../../../shared/ui/Button';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { useGetCollectionQuery, useUpdateCollectionMutation } from '../api';
import { useCollectionItems } from '../hooks/useCollectionItems';
import { imagesLabel } from '../lib/imagesLabel';
import { CollectionItemControls } from './CollectionItemControls';
import { DeleteCollectionDialog } from './DeleteCollectionDialog';
import { EditCollectionDialog } from './EditCollectionDialog';

interface CollectionViewProps {
  id: string;
  /** Actions the page offers over each image, apart from the collection ones. */
  renderActions?: (image: NasaImage) => ReactNode;
}

export function CollectionView({ id, renderActions }: CollectionViewProps) {
  const { currentData, isError, error, refetch } = useGetCollectionQuery(id);

  return (
    <AsyncContent
      data={currentData}
      isError={isError}
      errorMessage={error ? readApiProblem(error).message : undefined}
      onRetry={() => void refetch()}
    >
      {(collection) => (
        <>
          <Header collection={collection} />
          <Items collection={collection} renderActions={renderActions} />
        </>
      )}
    </AsyncContent>
  );
}

function Header({ collection }: { collection: CollectionDetail }) {
  const [dialog, setDialog] = useState<'edit' | 'delete' | null>(null);
  const [updateCollection] = useUpdateCollectionMutation();
  const navigate = useNavigate();
  const { id, name, description, items } = collection;
  const close = () => setDialog(null);

  return (
    <header className="flex flex-col gap-2">
      <h1 className="text-2xl font-bold break-words sm:text-3xl">{name}</h1>
      {description && <p className="whitespace-pre-line">{description}</p>}
      <p className="text-muted text-sm">{imagesLabel(items.length)}</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setDialog('edit')}>
          Editar
        </Button>
        <Button variant="secondary" onClick={() => setDialog('delete')}>
          Eliminar
        </Button>
      </div>

      <EditCollectionDialog
        open={dialog === 'edit'}
        title="Editar colección"
        submitLabel="Guardar cambios"
        initial={{ name, description }}
        onClose={close}
        onSubmit={async (body) => {
          await updateCollection({ id, body }).unwrap();
          close();
        }}
      />
      <DeleteCollectionDialog
        open={dialog === 'delete'}
        id={id}
        name={name}
        imageCount={items.length}
        onClose={close}
        onDeleted={() => void navigate('/colecciones', { replace: true })}
      />
    </header>
  );
}

function Items({
  collection,
  renderActions,
}: {
  collection: CollectionDetail;
  renderActions?: (image: NasaImage) => ReactNode;
}) {
  const { move, saveNote, remove } = useCollectionItems(collection.id);

  if (collection.items.length === 0) {
    return (
      <EmptyState
        title="Esta colección está vacía"
        description="Guardá imágenes desde la búsqueda."
        action={<ExploreLink />}
      />
    );
  }

  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {collection.items.map((item) => (
        <li key={item.image.id} className="grid">
          <ImageCard
            image={item.image}
            actions={
              <div className="flex w-full flex-col gap-2">
                {renderActions?.(item.image)}
                <CollectionItemControls
                  item={item}
                  total={collection.items.length}
                  onMove={(position) => move(item.image.id, position)}
                  onSaveNote={(note) => saveNote(item.image.id, note)}
                  onRemove={() => remove(item.image.id)}
                />
              </div>
            }
          />
        </li>
      ))}
    </ol>
  );
}

function ExploreLink(): ReactNode {
  return (
    <Link to="/explorar" className="text-accent underline">
      Explorar las imágenes
    </Link>
  );
}
