import { cn } from '../../lib/utils';

type FilterChipProps = {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
};

export function FilterChip({ selected, onClick, children }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-lg border px-3 py-2 text-left text-sm font-medium transition-[background-color,border-color,transform] duration-[var(--md-sys-motion-duration-short)] ease-[var(--md-sys-motion-emphasized)]',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-m3-primary',
        selected
          ? 'border-m3-primary bg-m3-primary-container text-m3-on-primary-container shadow-m3-1'
          : 'border-m3-outline-variant bg-m3-surface-container text-m3-on-surface hover:border-m3-outline hover:bg-m3-surface-container-high active:scale-[0.99]'
      )}
    >
      {children}
    </button>
  );
}
