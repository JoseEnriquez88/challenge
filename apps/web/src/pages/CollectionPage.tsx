import { Link, useParams } from 'react-router';
import { CollectionView } from '../features/collections';
import { CompareToggle } from '../features/comparison';
import { TagFilter, useTagFilter } from '../features/tags';

export default function CollectionPage() {
  const { id = '' } = useParams();
  const { selected, toggle, clear } = useTagFilter();

  return (
    <div className="flex flex-col gap-4">
      <Link to="/colecciones" className="text-accent self-start">
        ← Volver a tus colecciones
      </Link>
      <TagFilter selected={selected} onToggle={toggle} onClear={clear} />
      <CollectionView
        id={id}
        tagIds={selected}
        renderActions={(image) => <CompareToggle image={image} />}
      />
    </div>
  );
}
