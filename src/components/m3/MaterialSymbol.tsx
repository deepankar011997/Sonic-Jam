import { cn } from '../../lib/utils';

type MaterialSymbolProps = {
  name: string;
  className?: string;
  /** 20 | 24 | 32 | 40 | 48 */
  size?: number;
  filled?: boolean;
};

export function MaterialSymbol({ name, className, size = 24, filled = false }: MaterialSymbolProps) {
  return (
    <span
      className={cn('material-symbols align-middle select-none', className)}
      style={{
        fontSize: size,
        width: size,
        height: size,
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24`,
      }}
      aria-hidden
    >
      {name}
    </span>
  );
}
