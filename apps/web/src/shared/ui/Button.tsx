import type { ComponentProps } from 'react';

const VARIANTS = {
  primary: 'bg-accent text-canvas hover:bg-accent-strong',
  secondary: 'border border-line bg-surface text-ink hover:border-accent',
};

type ButtonProps = ComponentProps<'button'> & { variant?: keyof typeof VARIANTS };

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`rounded-card inline-flex min-h-11 items-center justify-center gap-2 px-4 font-medium transition-colors disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
