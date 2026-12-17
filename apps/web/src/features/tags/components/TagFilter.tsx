import { Button } from '../../../shared/ui/Button';
import { useGetTagsQuery } from '../api';

interface TagFilterProps {
  selected: string[];
  onToggle: (id: string) => void;
  onClear: () => void;
}

/** Optional help over a view: without tags, or if they cannot be read, it takes no room. */
export function TagFilter({ selected, onToggle, onClear }: TagFilterProps) {
  const { currentData } = useGetTagsQuery();
  const tags = currentData?.items.filter((tag) => tag.count > 0 || selected.includes(tag.id)) ?? [];
  if (tags.length === 0 && selected.length === 0) return null;

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-muted mb-2 text-sm">Filtrar por tags</legend>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Button
            key={tag.id}
            variant={selected.includes(tag.id) ? 'primary' : 'secondary'}
            aria-pressed={selected.includes(tag.id)}
            onClick={() => onToggle(tag.id)}
          >
            {tag.name}
          </Button>
        ))}
        {selected.length > 0 && (
          <Button variant="secondary" onClick={onClear}>
            Limpiar filtro
          </Button>
        )}
      </div>
    </fieldset>
  );
}
