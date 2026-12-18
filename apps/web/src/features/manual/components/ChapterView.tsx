import { Link } from 'react-router';
import type { ManualChapter } from '../types';

interface ChapterViewProps {
  chapter: ManualChapter;
  previous?: ManualChapter;
  next?: ManualChapter;
}

export function ChapterView({ chapter, previous, next }: ChapterViewProps) {
  return (
    <article className="flex min-w-0 flex-1 flex-col gap-10">
      <header className="flex flex-col gap-3">
        <p className="text-accent text-sm font-semibold">{chapter.group}</p>
        <h1 className="text-3xl font-bold sm:text-4xl">{chapter.title}</h1>
        <p className="text-muted max-w-prose text-lg">{chapter.summary}</p>
        {chapter.sections.length > 1 && (
          <nav aria-label="En esta página">
            <ul className="flex flex-wrap gap-2">
              {chapter.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="border-line text-muted hover:border-accent hover:text-ink inline-flex min-h-9 items-center rounded-full border px-3 text-sm"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {chapter.sections.map((section) => (
        <section key={section.id} id={section.id} className="flex scroll-mt-4 flex-col gap-4">
          <h2 className="border-line border-b pb-2 text-2xl font-semibold">{section.title}</h2>
          {section.body}
        </section>
      ))}

      <nav
        aria-label="Capítulo anterior y siguiente"
        className="border-line flex flex-col gap-3 border-t pt-6 sm:flex-row sm:justify-between"
      >
        {previous ? <PagerLink chapter={previous} label="Anterior" /> : <span />}
        {next && <PagerLink chapter={next} label="Siguiente" align="sm:text-right" />}
      </nav>
    </article>
  );
}

function PagerLink({
  chapter,
  label,
  align = '',
}: {
  chapter: ManualChapter;
  label: string;
  align?: string;
}) {
  return (
    <Link
      to={`/manual/${chapter.slug}`}
      className={`rounded-card border-line hover:border-accent flex flex-col border px-4 py-3 ${align}`}
    >
      <span className="text-muted text-sm">{label}</span>
      <span className="text-accent font-semibold">{chapter.title}</span>
    </Link>
  );
}
