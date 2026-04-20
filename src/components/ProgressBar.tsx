interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="fixed left-0 right-0 top-0 z-50 h-1.5 bg-m3-surface-container-highest">
      <div
        className="h-full rounded-r-full bg-m3-primary transition-[width] duration-[var(--md-sys-motion-duration-medium)] ease-[var(--md-sys-motion-emphasized)]"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuenow={current + 1}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-label={`Section ${current + 1} of ${total}`}
      />
    </div>
  );
}
