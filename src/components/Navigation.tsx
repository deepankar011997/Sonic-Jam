import { ChevronLeft, ChevronRight } from 'lucide-react';
import { M3FilledButton, M3TextButton } from './m3/M3Buttons';
import { MaterialSymbol } from './m3/MaterialSymbol';

export type ColorScheme = 'system' | 'light' | 'dark';

interface NavigationProps {
  currentSection: number;
  totalSections: number;
  onPrevious: () => void;
  onNext: () => void;
  colorScheme: ColorScheme;
  onCycleColorScheme: () => void;
}

export function Navigation({
  currentSection,
  totalSections,
  onPrevious,
  onNext,
  colorScheme,
  onCycleColorScheme,
}: NavigationProps) {
  const schemeIcon =
    colorScheme === 'system' ? 'routine' : colorScheme === 'light' ? 'light_mode' : 'dark_mode';
  const schemeLabel =
    colorScheme === 'system' ? 'Theme: system' : colorScheme === 'light' ? 'Theme: light' : 'Theme: dark';

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-m3-outline-variant bg-m3-surface-container/95 py-3 pl-4 pr-3 shadow-m3-2 backdrop-blur-md supports-[backdrop-filter]:bg-m3-surface-container/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
        <M3TextButton onClick={onPrevious} disabled={currentSection === 0}>
          <ChevronLeft size={20} strokeWidth={2} />
          <span className="hidden sm:inline">Previous</span>
        </M3TextButton>

        <div className="flex flex-1 flex-col items-center gap-1 px-2 sm:flex-row sm:justify-center sm:gap-3">
          <span className="text-center text-xs font-medium text-m3-on-surface-variant sm:text-sm">
            Section {currentSection + 1} of {totalSections}
          </span>
          <button
            type="button"
            onClick={onCycleColorScheme}
            className="inline-flex items-center gap-1.5 rounded-full border border-m3-outline px-3 py-1 text-xs font-medium text-m3-on-surface transition-colors hover:bg-m3-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-m3-primary"
            aria-label={schemeLabel}
            title={schemeLabel}
          >
            <MaterialSymbol name={schemeIcon} size={18} />
            <span className="hidden sm:inline">{schemeLabel}</span>
          </button>
        </div>

        <M3FilledButton
          onClick={onNext}
          disabled={currentSection === totalSections - 1}
          className="min-w-0 shrink-0 px-4 sm:px-6"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={20} strokeWidth={2} />
        </M3FilledButton>
      </div>
    </div>
  );
}
