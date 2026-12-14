import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  /** Suggested next step. */
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-card border-line flex flex-col items-center gap-3 border border-dashed p-8 text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && <p className="text-muted">{description}</p>}
      {action}
    </div>
  );
}
