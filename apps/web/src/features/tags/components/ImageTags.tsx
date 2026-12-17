import { MAX_TAGS_PER_IMAGE, TAG_MAX_LENGTH } from '@orbita/contracts';
import { useId } from 'react';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { TagInput } from '../../../shared/ui/TagInput';
import { useImageTags } from '../hooks/useImageTags';
import { TagSuggestions } from './TagSuggestions';

export function ImageTags({ imageId }: { imageId: string }) {
  const {
    tags,
    isError,
    errorMessage,
    retry,
    options,
    add,
    remove,
    suggestions,
    isSuggesting,
    suggestionError,
    requestSuggestions,
    accept,
    dismiss,
  } = useImageTags(imageId);
  const titleId = useId();

  return (
    <section aria-labelledby={titleId} className="flex flex-col gap-3">
      <h2 id={titleId} className="text-lg font-bold">
        Tus tags
      </h2>
      <AsyncContent data={tags} isError={isError} errorMessage={errorMessage} onRetry={retry}>
        {(saved) => (
          <>
            <TagInput
              label="Nuevo tag"
              values={saved.map((tag) => tag.name)}
              options={options}
              maxValues={MAX_TAGS_PER_IMAGE}
              maxLength={TAG_MAX_LENGTH}
              onAdd={add}
              onRemove={remove}
            />
            {saved.length < MAX_TAGS_PER_IMAGE && (
              <TagSuggestions
                suggestions={suggestions}
                isSuggesting={isSuggesting}
                errorMessage={suggestionError}
                onRequest={requestSuggestions}
                onAccept={accept}
                onDismiss={dismiss}
              />
            )}
          </>
        )}
      </AsyncContent>
    </section>
  );
}
