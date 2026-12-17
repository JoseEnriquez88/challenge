import { MAX_SEMANTIC_PAGE, type NasaImage, type SemanticSearchResponse } from '@orbita/contracts';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { ImageGrid } from '../../../shared/image/ImageGrid';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { Pagination } from './Pagination';

/** The Archive admits up to 100 characters. */
const LIBRARY_QUERY_LENGTH = 100;

interface DescribeResultsProps {
  data: SemanticSearchResponse;
  onPage: (page: number) => void;
  renderActions?: (image: NasaImage) => ReactNode;
}

export function DescribeResults({ data, onPage, renderActions }: DescribeResultsProps) {
  const location = useLocation();

  return (
    <>
      <CatalogNote data={data} />
      <ImageGrid
        images={data.items}
        linkState={{ search: location.search }}
        renderActions={renderActions}
      />
      <Pagination
        page={data.page}
        totalPages={Math.min(Math.ceil(data.total / data.pageSize), MAX_SEMANTIC_PAGE)}
        onChange={onPage}
      />
    </>
  );
}

export function NoMatches({ data, query }: { data: SemanticSearchResponse; query: string }) {
  const search = new URLSearchParams({ q: query.slice(0, LIBRARY_QUERY_LENGTH) });

  return (
    <>
      <CatalogNote data={data} />
      <EmptyState
        title="Nada en el catálogo se parece a eso"
        description="El Archivo NASA es mucho más grande, pero busca por palabras en inglés."
        action={
          <Link to={`/explorar?${search}`} className="text-accent underline">
            Buscar lo mismo en el Archivo NASA
          </Link>
        }
      />
    </>
  );
}

/** How much can be found, and how it is being searched. */
function CatalogNote({ data }: { data: SemanticSearchResponse }) {
  return (
    <>
      <p role="status" className="text-muted text-sm">
        {data.total.toLocaleString('es-AR')} {data.total === 1 ? 'resultado' : 'resultados'} en un
        catálogo de {data.catalogSize.toLocaleString('es-AR')} imágenes
      </p>
      {data.mode === 'text' && (
        <p className="rounded-card border-line bg-surface border p-3 text-sm">
          La búsqueda por significado no está disponible: se comparan palabras, así que conviene
          escribir en inglés.
        </p>
      )}
    </>
  );
}
