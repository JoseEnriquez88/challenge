import { Link } from 'react-router';
import { CollectionList } from '../features/collections';

export default function CollectionsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold sm:text-3xl">Tus colecciones</h1>
      <Link to="/etiquetas" className="text-accent self-start underline">
        Administrar tags
      </Link>
      <CollectionList />
    </div>
  );
}
