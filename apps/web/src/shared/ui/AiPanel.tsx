import { AI_DISCLAIMER } from '@orbita/contracts';
import { type ReactNode, useId } from 'react';
import { Link } from 'react-router';
import { ErrorState } from './ErrorState';
import { Spinner } from './Spinner';

export interface AiPanelSession {
  /** Set when there is no session: the panel only invites to sign in. */
  loginHref?: string;
  /** False while the session is being recovered. */
  ready: boolean;
  /** Set when the session could not be checked: offers to try again. */
  onRetrySession?: () => void;
}

interface AiPanelProps extends AiPanelSession {
  title: string;
  /** The invitation to sign in. Only a panel that can ask for a session needs it. */
  loginLabel?: string;
  children: ReactNode;
}

/**
 * Frame of everything an AI writes: the same warning and, when it needs one, the same session
 * rules.
 */
export function AiPanel({
  title,
  loginLabel,
  loginHref,
  ready,
  onRetrySession,
  children,
}: AiPanelProps) {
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
        <p className="text-muted text-sm">{AI_DISCLAIMER}</p>
      </header>
      {loginHref ? (
        <Link to={loginHref} className="text-accent underline">
          {loginLabel}
        </Link>
      ) : onRetrySession ? (
        <ErrorState message="No pudimos comprobar tu sesión." onRetry={onRetrySession} />
      ) : ready ? (
        children
      ) : (
        <Spinner />
      )}
    </section>
  );
}
