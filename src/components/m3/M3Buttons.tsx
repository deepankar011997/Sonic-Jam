import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export function M3FilledButton({
  className,
  disabled,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium',
        'bg-m3-primary text-m3-on-primary shadow-m3-1',
        'transition-[transform,box-shadow,opacity] duration-[var(--md-sys-motion-duration-short)] ease-[var(--md-sys-motion-emphasized)]',
        'hover:shadow-m3-2 active:scale-[0.98]',
        'disabled:pointer-events-none disabled:bg-m3-on-surface/12 disabled:text-m3-on-surface/40 disabled:shadow-none',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function M3TextButton({
  className,
  disabled,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium',
        'text-m3-primary',
        'transition-[background-color,opacity] duration-[var(--md-sys-motion-duration-short)] ease-[var(--md-sys-motion-emphasized)]',
        'hover:bg-m3-primary/8 active:bg-m3-primary/12',
        'disabled:pointer-events-none disabled:text-m3-on-surface/40',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function M3OutlinedButton({
  className,
  disabled,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full border border-m3-outline px-5 py-2.5 text-sm font-medium',
        'text-m3-primary bg-transparent',
        'transition-[background-color,transform] duration-[var(--md-sys-motion-duration-short)] ease-[var(--md-sys-motion-emphasized)]',
        'hover:bg-m3-primary/8 active:scale-[0.98]',
        'disabled:pointer-events-none disabled:border-m3-on-surface/12 disabled:text-m3-on-surface/40',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
