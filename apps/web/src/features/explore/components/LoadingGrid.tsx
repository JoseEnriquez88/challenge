import { Skeleton } from '../../../shared/ui/Skeleton';

export function LoadingGrid() {
  return (
    <div role="status" className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
      <span className="sr-only">Buscando imágenes…</span>
      {Array.from({ length: 8 }, (_, index) => (
        <Skeleton key={index} className="aspect-square w-full" />
      ))}
    </div>
  );
}
