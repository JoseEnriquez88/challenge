import { type ComponentProps, useId } from 'react';

type TextareaProps = ComponentProps<'textarea'> & { label: string; error?: string };

export function Textarea({ label, error, className = '', ...props }: TextareaProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-muted text-sm">
        {label}
      </label>
      <textarea
        id={id}
        rows={3}
        className={`rounded-card border-field bg-surface text-ink border px-3 py-2 ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-danger text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
