import type { ComponentProps } from 'react';
import { Link } from 'react-router';

const VARIANTS = {
  primary: 'bg-accent text-canvas hover:bg-accent-strong',
  secondary: 'border border-field bg-surface text-ink hover:border-accent',
};

type Variant = keyof typeof VARIANTS;

const classesFor = (variant: Variant, className: string) =>
  `rounded-card inline-flex min-h-11 items-center justify-center gap-2 px-4 font-medium transition-colors disabled:opacity-50 ${VARIANTS[variant]} ${className}`;

type ButtonProps = ComponentProps<'button'> & { variant?: Variant };

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return <button type="button" className={classesFor(variant, className)} {...props} />;
}

type LinkButtonProps = ComponentProps<typeof Link> & { variant?: Variant };

/** A link that looks like a button, for actions that are a navigation. */
export function LinkButton({ variant = 'primary', className = '', ...props }: LinkButtonProps) {
  return <Link className={classesFor(variant, className)} {...props} />;
}
