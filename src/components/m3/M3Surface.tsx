import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

type M3SurfaceVariant = 'default' | 'raised' | 'tonal';

const variantClass: Record<M3SurfaceVariant, string> = {
  default:
    'bg-m3-surface-container border border-m3-outline-variant shadow-m3-1',
  raised:
    'bg-m3-surface-container-high border border-m3-outline-variant shadow-m3-2',
  tonal:
    'bg-m3-primary-container border border-m3-outline-variant/40 text-m3-on-primary-container shadow-m3-1',
};

export interface M3SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  variant?: M3SurfaceVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingClass = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function M3Surface({
  variant = 'default',
  padding = 'md',
  className,
  children,
  ...rest
}: M3SurfaceProps) {
  return (
    <div
      className={cn(
        'rounded-m3-lg',
        variantClass[variant],
        paddingClass[padding],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
