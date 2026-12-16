import { type ImageSearchResponse, LIBRARY_MAX_RESULTS, type NasaImage } from '@orbita/contracts';
import { type ReactNode, useState } from 'react';
import { useLocation } from 'react-router';
import { ImageGrid } from '../../../shared/image/ImageGrid';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { Button } from '../../../shared/ui/Button';
import { Dialog } from '../../../shared/ui/Dialog';
import { Skeleton } from '../../../shared/ui/Skeleton';
import { useGetImageFiltersQuery } from '../api';
import { useImageSearch } from '../hooks/useImageSearch';
import { ActiveFilters } from './ActiveFilters';
import { ModeTabs } from './ModeTabs';
import { NoResults } from './NoResults';
import { Pagination } from './Pagination';
import { SearchFilters } from './SearchFilters';

interface ExplorerProps {
  /** Actions the page offers over each image. */
  renderActions?: (image: NasaImage) => ReactNode;
}

export function Explorer({ renderActions }: ExplorerProps) {
  const search = useImageSearch();
  const { data: options } = useGetImageFiltersQuery();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const location = useLocation();

  const filters = (
    <SearchFilters
      mode={search.mode}
      values={search.values}
      errors={search.errors}
      options={options}
      onChange={search.setFilters}
    />
  );

  return (
    <div className="flex flex-col gap-4">
      <ModeTabs mode={search.mode} onChange={search.setMode} />

      <Button variant="secondary" className="md:hidden" onClick={() => setFiltersOpen(true)}>
        Filtros
      </Button>
      <Dialog open={filtersOpen} onClose={() => setFiltersOpen(false)}>
        <Dialog.Title>Filtros</Dialog.Title>
        <Dialog.Body>{filters}</Dialog.Body>
        <Dialog.Actions>
          <Button onClick={() => setFiltersOpen(false)}>Ver resultados</Button>
        </Dialog.Actions>
      </Dialog>

      <div className="grid gap-6 md:grid-cols-[16rem_1fr]">
        <aside className="hidden md:block">{filters}</aside>

        <section aria-label="Resultados" className="flex min-w-0 flex-col gap-4">
          <ActiveFilters
            mode={search.mode}
            values={search.values}
            options={options}
            onRemove={(name) => search.setFilters({ [name]: undefined })}
          />

          {search.query ? (
            <AsyncContent
              data={search.data}
              isError={search.isError}
              errorMessage={search.errorMessage}
              onRetry={search.retry}
              loading={<LoadingGrid />}
              isEmpty={(data) => data.items.length === 0}
              empty={<NoResults />}
            >
              {(data) => (
                <>
                  <Summary data={data} />
                  <ImageGrid
                    images={data.items}
                    linkState={{ search: location.search }}
                    renderActions={renderActions}
                  />
                  <Pagination
                    page={data.page}
                    totalPages={countPages(data, search.mode === 'library')}
                    onChange={search.setPage}
                  />
                </>
              )}
            </AsyncContent>
          ) : (
            <p role="alert" className="text-danger">
              Revisá los filtros: {Object.values(search.errors).join('. ')}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

function countPages({ total, pageSize }: ImageSearchResponse, isLibrary: boolean): number {
  const pages = Math.ceil(total / pageSize);
  return isLibrary ? Math.min(pages, Math.floor(LIBRARY_MAX_RESULTS / pageSize)) : pages;
}

function Summary({ data }: { data: ImageSearchResponse }) {
  return (
    <>
      <p role="status" className="text-muted text-sm">
        {data.total.toLocaleString('es-AR')} resultados
      </p>
      {data.stale && (
        <p className="rounded-card border-line bg-surface border p-3 text-sm">
          NASA no responde. Estos son resultados guardados de una búsqueda anterior.
        </p>
      )}
    </>
  );
}

function LoadingGrid() {
  return (
    <div role="status" className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
      <span className="sr-only">Buscando imágenes…</span>
      {Array.from({ length: 8 }, (_, index) => (
        <Skeleton key={index} className="aspect-square w-full" />
      ))}
    </div>
  );
}
