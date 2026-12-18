import { Link, ScrollRestoration, useParams } from 'react-router';
import { CHAPTERS, ChapterView, ManualSidebar } from '../features/manual';
import { usePageTitle } from '../shared/hooks/usePageTitle';
import { LinkButton } from '../shared/ui/Button';
import { EmptyState } from '../shared/ui/EmptyState';

/** Outside the layout: the manual has its own header and index, and needs no API. */
export default function ManualPage() {
  const { chapter: slug } = useParams();
  const index = slug ? CHAPTERS.findIndex((chapter) => chapter.slug === slug) : 0;
  const chapter = CHAPTERS[index];
  usePageTitle(chapter ? `${chapter.title} · Manual` : 'Manual');

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="bg-surface sr-only p-3 focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Saltar al contenido
      </a>
      <header className="border-line border-b">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/manual" className="text-lg font-bold">
            Órbita <span className="text-muted font-normal">· Manual</span>
          </Link>
          <LinkButton to="/">Ir a la aplicación</LinkButton>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 lg:flex-row">
        <ManualSidebar chapters={CHAPTERS} />
        <main id="content" className="flex min-w-0 flex-1">
          {chapter ? (
            <ChapterView
              // A new chapter starts from scratch, without state of the previous one.
              key={chapter.slug}
              chapter={chapter}
              previous={CHAPTERS[index - 1]}
              next={CHAPTERS[index + 1]}
            />
          ) : (
            <div className="flex-1">
              <EmptyState
                title="Ese capítulo no existe"
                action={<LinkButton to="/manual">Ir al primer capítulo</LinkButton>}
              />
            </div>
          )}
        </main>
      </div>
      <ScrollRestoration />
    </div>
  );
}
