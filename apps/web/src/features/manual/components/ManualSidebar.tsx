import { useState } from 'react';
import { NavLink } from 'react-router';
import { Button } from '../../../shared/ui/Button';
import type { ManualChapter } from '../types';

/** Index of chapters: always visible on wide screens, behind a button on narrow ones. */
export function ManualSidebar({ chapters }: { chapters: ManualChapter[] }) {
  const [open, setOpen] = useState(false);
  const groups = [...new Set(chapters.map((chapter) => chapter.group))];

  return (
    <div className="lg:sticky lg:top-4 lg:max-h-[calc(100dvh-2rem)] lg:w-60 lg:shrink-0 lg:self-start lg:overflow-y-auto">
      <Button
        variant="secondary"
        className="w-full lg:hidden"
        aria-expanded={open}
        aria-controls="manual-index"
        onClick={() => setOpen((value) => !value)}
      >
        Capítulos
      </Button>
      <nav
        id="manual-index"
        aria-label="Capítulos"
        className={`${open ? 'mt-3 flex' : 'hidden'} flex-col gap-5 lg:mt-0 lg:flex`}
      >
        {groups.map((group) => (
          <div key={group}>
            <p className="text-muted px-3 text-xs font-semibold tracking-wide uppercase">{group}</p>
            <ul className="mt-1">
              {chapters
                .filter((chapter) => chapter.group === group)
                .map((chapter) => (
                  <li key={chapter.slug}>
                    <NavLink
                      to={`/manual/${chapter.slug}`}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `rounded-card flex min-h-10 items-center px-3 ${isActive ? 'bg-surface text-accent font-semibold' : 'text-ink hover:bg-surface'}`
                      }
                    >
                      {chapter.title}
                    </NavLink>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
}
