import { NavLink, Outlet, useMatches } from 'react-router';
import { AuthNav, useRestoreSession, useSession } from '../features/auth';
import { CompareTray } from '../features/comparison';
import { ServerStatusNotice } from '../features/system';
import { usePageTitle } from '../shared/hooks/usePageTitle';

const LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/explorar', label: 'Explorar' },
  // Only with a session: someone who has not signed up has no collections yet.
  { to: '/colecciones', label: 'Colecciones', private: true },
  { to: '/manual', label: 'Manual' },
];

export function Layout() {
  // Recovers the session once, whichever page the visit starts on.
  useRestoreSession();
  const { status } = useSession();
  const links = LINKS.filter((link) => !link.private || status === 'authenticated');
  // Each route names its own tab, in `router.tsx`.
  const handle = useMatches().at(-1)?.handle as { title?: string } | undefined;
  usePageTitle(handle?.title);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="bg-surface sr-only p-3 focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Saltar al contenido
      </a>
      <header className="border-line border-b">
        <nav
          aria-label="Principal"
          className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <NavLink to="/" className="text-lg font-bold">
            Órbita
          </NavLink>
          <ul className="flex flex-wrap gap-x-4 [&_a]:inline-flex [&_a]:min-h-9 [&_a]:items-center">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => (isActive ? 'text-accent' : 'text-muted')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <AuthNav />
          </ul>
        </nav>
      </header>
      <main id="content" className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
        <ServerStatusNotice />
        <Outlet />
      </main>
      <CompareTray />
    </div>
  );
}
