import { Moon, Sun } from 'lucide-react';
import { useEffect } from 'react';
import type { AccountSettings } from '../types/newsletter';

interface ThemeToggleProps {
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
  className?: string;
  compact?: boolean;
}

export function ThemeToggle({ accountSettings, setAccountSettings, className = '', compact = false }: ThemeToggleProps) {
  const toggleTheme = () => {
    const newTheme = accountSettings.theme === 'light' ? 'dark' : 'light';
    setAccountSettings({
      ...accountSettings,
      theme: newTheme
    });
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(accountSettings.theme);
    localStorage.setItem('theme', accountSettings.theme);
  }, [accountSettings.theme]);

  const sizeClasses = compact
    ? 'p-1 sm:p-2 rounded-lg sm:rounded-xl'
    : 'gap-2 px-4 py-2 rounded-xl';

  const iconSize = compact ? 16 : 18;
  const iconResponsiveClass = compact ? 'w-4 h-4 sm:w-5 sm:h-5' : '';

  return (
    <button
      onClick={toggleTheme}
      className={`flex items-center ${sizeClasses} bg-surface-secondary hover:bg-surface-tertiary text-ink-secondary transition-all duration-200 shadow-custom border border-line ${className}`}
      aria-label={`Switch to ${accountSettings.theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {accountSettings.theme === 'light' ? (
        <Moon size={iconSize} className={`text-teal-500 ${iconResponsiveClass}`} />
      ) : (
        <Sun size={iconSize} className={`text-orange-500 ${iconResponsiveClass}`} />
      )}
      {!compact && (
        <span className="text-sm font-medium hidden sm:inline">
          {accountSettings.theme === 'light' ? 'Dark' : 'Light'}
        </span>
      )}
    </button>
  );
}
