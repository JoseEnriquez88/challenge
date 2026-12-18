import type { CollectionSummary } from '@orbita/contracts';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { useCollectionPicker } from '../hooks/useCollectionPicker';
import { CollectionForm } from './CollectionForm';

interface CollectionPickerProps {
  imageId: string;
  /** Collections that already hold the image. */
  savedIn: string[];
}

export function CollectionPicker({ imageId, savedIn }: CollectionPickerProps) {
  const { data, isError, retry, saveError, setSaved, createAndSave } = useCollectionPicker(imageId);

  return (
    <div className="flex flex-col gap-4">
      <AsyncContent
        data={data}
        isError={isError}
        onRetry={retry}
        errorMessage="No pudimos cargar tus colecciones."
        isEmpty={(list) => list.items.length === 0}
        empty={<p>Todavía no tienes colecciones. Crea la primera.</p>}
      >
        {(list) => <Options items={list.items} savedIn={savedIn} onToggle={setSaved} />}
      </AsyncContent>

      {saveError && (
        <p role="alert" className="text-danger text-sm">
          {saveError}
        </p>
      )}

      <details>
        <summary className="text-accent cursor-pointer py-2">Nueva colección</summary>
        <CollectionForm
          // A new collection empties the form, ready for another one.
          key={data?.items.length}
          submitLabel="Crear y guardar"
          onSubmit={createAndSave}
        />
      </details>
    </div>
  );
}

interface OptionsProps {
  items: CollectionSummary[];
  savedIn: string[];
  onToggle: (collectionId: string, saved: boolean) => void;
}

function Options({ items, savedIn, onToggle }: OptionsProps) {
  return (
    <ul className="text-ink flex max-h-64 flex-col overflow-y-auto">
      {items.map((collection) => (
        <li key={collection.id}>
          <label className="flex min-h-11 items-center gap-3">
            <input
              type="checkbox"
              className="size-5"
              checked={savedIn.includes(collection.id)}
              onChange={(event) => onToggle(collection.id, event.target.checked)}
            />
            <span className="min-w-0 break-words">{collection.name}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}
