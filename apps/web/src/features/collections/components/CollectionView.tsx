import type { CollectionDetail, NasaImage } from '@orbita/contracts';
import { type ReactNode, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { ImageCard } from '../../../shared/image/ImageCard';
import { imagesLabel } from '../../../shared/image/imagesLabel';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { Button } from '../../../shared/ui/Button';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { useToast } from '../../../shared/ui/Toast';
import { useGetCollectionQuery, useUpdateCollectionMutation } from '../api';
import { useCollectionItems } from '../hooks/useCollectionItems';
import { CollectionItemControls } from './CollectionItemControls';
import { DeleteCollectionDialog } from './DeleteCollectionDialog';
import { EditCollectionDialog } from './EditCollectionDialog';

interface CollectionViewProps {
  id: string;
  /** Show only the images that have all these tags. */
  tagIds?: string[];
  /** Actions the page offers over each image, apart from the collection ones. */
  renderActions?: (image: NasaImage) => ReactNode;
  /** Actions the page offers over the whole collection, next to edit and delete. */
  renderHeaderActions?: (collection: CollectionDetail) => ReactNode;
  /** Slot between the header and the images. */
  toolbar?: ReactNode;
  /** Shown in place of the grid, when the page offers another way to see the images. */
  content?: ReactNode;
}

export function CollectionView({
  id,
  tagIds = [],
  renderActions,
  renderHeaderActions,
  toolbar,
  content,
}: CollectionViewProps) {
  const { currentData, isError, error, refetch } = useGetCollectionQuery({ id, tagIds });

  return (
    <AsyncContent
      data={currentData}
      isError={isError}
      errorMessage={error ? readApiProblem(error).message : undefined}
      onRetry={() => void refetch()}
    >
      {(collection) => (
        <>
          <Header collection={collection} actions={renderHeaderActions?.(collection)} />
          {toolbar}
          {content ?? (
            <Items
              collection={collection}
              filtered={tagIds.length > 0}
              renderActions={renderActions}
            />
          )}
        </>
      )}
    </AsyncContent>
  );
}

function Header({ collection, actions }: { collection: CollectionDetail; actions?: ReactNode }) {
  const [dialog, setDialog] = useState<'edit' | 'delete' | null>(null);
  const [updateCollection] = useUpdateCollectionMutation();
  const navigate = useNavigate();
  const toast = useToast();
  const { id, name, description, imageCount } = collection;
  const close = () => setDialog(null);

  return (
    <header className="flex flex-col gap-2">
      <h1 className="text-2xl font-bold break-words sm:text-3xl">{name}</h1>
      {description && <p className="whitespace-pre-line">{description}</p>}
      <p className="text-muted text-sm">{imagesLabel(imageCount)}</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setDialog('edit')}>
          Editar
        </Button>
        <Button variant="secondary" onClick={() => setDialog('delete')}>
          Eliminar
        </Button>
        {actions}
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
          toast('Cambios guardados');
        }}
      />
      <DeleteCollectionDialog
        open={dialog === 'delete'}
        id={id}
        name={name}
        imageCount={imageCount}
        onClose={close}
        onDeleted={() => void navigate('/colecciones', { replace: true })}
      />
    </header>
  );
}

function Items({
  collection,
  filtered,
  renderActions,
}: {
  collection: CollectionDetail;
  filtered: boolean;
  renderActions?: (image: NasaImage) => ReactNode;
}) {
  const { move, saveNote, remove } = useCollectionItems(collection.id);

  if (filtered && collection.items.length === 0 && collection.imageCount > 0) {
    return (
      <EmptyState
        title="Ninguna imagen tiene todos esos tags"
        description="Quitá algún tag del filtro."
      />
    );
  }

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
                  total={collection.imageCount}
                  canMove={!filtered}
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
