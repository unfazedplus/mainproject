import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { AccountSettings } from '../../types/newsletter';
import { Logo } from '../Logo';
import { ThemeToggle } from '../ThemeToggle';

interface ViewHeaderProps {
  title: string;
  onBack: () => void;
  backLabel?: string;
  accountSettings?: AccountSettings;
  setAccountSettings?: (settings: AccountSettings) => void;
  children?: ReactNode;
}

export function ViewHeader({
  title,
  onBack,
  backLabel = 'Back',
  accountSettings,
  setAccountSettings,
  children,
}: ViewHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-xl">
      <div className="app-container flex min-h-[3.25rem] items-center justify-between gap-2 py-1 sm:min-h-14 sm:gap-3">
        <button onClick={onBack} className="flex min-w-0 items-center gap-2 rounded-lg sm:gap-3" aria-label={backLabel}>
          <Logo className="h-7 w-auto shrink-0 sm:h-8" />
          <div className="hidden h-5 w-px bg-line sm:block" />
          <span className="truncate text-xs font-semibold text-ink sm:text-sm">{title}</span>
        </button>

        <div className="flex shrink-0 items-center gap-2">
          {accountSettings && setAccountSettings && (
            <ThemeToggle
              accountSettings={accountSettings}
              setAccountSettings={setAccountSettings}
              compact
            />
          )}
          {children}
          <button onClick={onBack} className="btn-secondary header-control px-2.5 sm:px-3.5">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">{backLabel}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
