import { Link } from 'react-router';
import { EmptyState } from '../ui/EmptyState';

/** What any view of a collection shows when it has no images to show. */
export function EmptyCollection({ filteredOut }: { filteredOut: boolean }) {
  if (filteredOut) {
    return (
      <EmptyState
        title="Ninguna imagen tiene todos esos tags"
        description="Quita algún tag del filtro."
      />
    );
  }

  return (
    <EmptyState
      title="Esta colección está vacía"
      description="Guarda imágenes desde la búsqueda."
      action={
        <Link to="/explorar" className="text-accent underline">
          Explorar las imágenes
        </Link>
      }
    />
  );
}
