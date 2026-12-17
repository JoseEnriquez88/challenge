import { type ComponentProps, useId } from 'react';

type SelectProps = ComponentProps<'select'> & { label: string; error?: string };

export function Select({ label, error, className = '', children, ...props }: SelectProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-muted text-sm">
        {label}
      </label>
      <select
        id={id}
        className={`rounded-card border-field bg-surface text-ink min-h-11 border px-3 ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p id={errorId} className="text-danger text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
