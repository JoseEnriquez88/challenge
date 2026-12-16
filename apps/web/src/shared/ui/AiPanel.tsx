import { type ReactNode, useId } from 'react';
import { Link } from 'react-router';
import { Spinner } from './Spinner';

export interface AiPanelSession {
  /** Set when there is no session: the panel only invites to sign in. */
  loginHref?: string;
  /** False while the session is being recovered. */
  ready: boolean;
}

interface AiPanelProps extends AiPanelSession {
  title: string;
  loginLabel: string;
  children: ReactNode;
}

/** Frame of everything an AI writes: the same warning and the same session rules. */
export function AiPanel({ title, loginLabel, loginHref, ready, children }: AiPanelProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-card border-line bg-surface flex flex-col gap-3 border p-4"
    >
      <header>
        <h2 id={titleId} className="text-lg font-bold">
          {title}
        </h2>
        <p className="text-muted text-sm">
          Lo escribe un modelo de IA y puede equivocarse. No son datos de NASA.
        </p>
      </header>
      {loginHref ? (
        <Link to={loginHref} className="text-accent underline">
          {loginLabel}
        </Link>
      ) : ready ? (
        children
      ) : (
        <Spinner />
      )}
    </section>
  );
}
