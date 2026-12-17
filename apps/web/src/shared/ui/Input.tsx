import { type ComponentProps, useId } from 'react';

type InputProps = ComponentProps<'input'> & { label: string; error?: string };

export function Input({ label, error, className = '', ...props }: InputProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-muted text-sm">
        {label}
      </label>
      <input
        id={id}
        className={`rounded-card border-field bg-surface min-h-11 border px-3 ${className}`}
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
