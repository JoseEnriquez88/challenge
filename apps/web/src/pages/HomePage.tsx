import { Link } from 'react-router';
import { ApiStatusCard } from '../features/system';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Órbita</h1>
        <p className="text-muted mt-2 max-w-prose">
          Explorá, coleccioná y entendé las imágenes de la NASA.
        </p>
        <Link to="/explorar" className="text-accent mt-3 inline-block underline">
          Explorar las imágenes
        </Link>
      </header>
      <ApiStatusCard />
    </div>
  );
}
