import { Link } from 'react-router';
import { EmptyState } from '../shared/ui/EmptyState';

export default function NotFoundPage() {
  return (
    <EmptyState
      title="Esta página no existe"
      description="Revisá la dirección o volvé al inicio."
      action={
        <Link to="/" className="text-accent underline">
          Ir al inicio
        </Link>
      }
    />
  );
}
