import { Link, useParams } from 'react-router';
import { CollectionView } from '../features/collections';
import { CompareToggle } from '../features/comparison';

export default function CollectionPage() {
  const { id = '' } = useParams();

  return (
    <div className="flex flex-col gap-4">
      <Link to="/colecciones" className="text-accent self-start">
        ← Volver a tus colecciones
      </Link>
      <CollectionView id={id} renderActions={(image) => <CompareToggle image={image} />} />
    </div>
  );
}
