import { Link } from 'react-router';
import { TagManager } from '../features/tags';

export default function TagsPage() {
  return (
    <div className="flex flex-col gap-4">
      <Link to="/colecciones" className="text-accent self-start">
        ← Volver a tus colecciones
      </Link>
      <h1 className="text-2xl font-bold sm:text-3xl">Tus tags</h1>
      <TagManager />
    </div>
  );
}
