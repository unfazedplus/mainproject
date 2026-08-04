import { Moon, Sun } from 'lucide-react';
import { useEffect } from 'react';
import type { AccountSettings } from '../types/newsletter';

interface ThemeToggleProps {
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
  className?: string;
}

export function ThemeToggle({ accountSettings, setAccountSettings, className = '' }: ThemeToggleProps) {
  const toggleTheme = () => {
    const newTheme = accountSettings.theme === 'light' ? 'dark' : 'light';
    setAccountSettings({
      ...accountSettings,
      theme: newTheme
    });
  };

  // Apply theme changes immediately
  useEffect(() => {
    const root = document.documentElement;
    
    // Remove existing theme classes
    root.classList.remove('light', 'dark');
    
    // Apply current theme
    root.classList.add(accountSettings.theme);
    
    // Store in localStorage for persistence
    localStorage.setItem('theme', accountSettings.theme);
  }, [accountSettings.theme]);

  return (
    <button
      onClick={toggleTheme}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-secondary hover:bg-surface-tertiary text-ink-secondary transition-all duration-200 shadow-custom border border-line ${className}`}
      aria-label={`Switch to ${accountSettings.theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {accountSettings.theme === 'light' ? (
        <Moon size={18} className="text-violet-500" />
      ) : (
        <Sun size={18} className="text-orange-500" />
      )}
      <span className="text-sm font-medium hidden sm:inline">
        {accountSettings.theme === 'light' ? 'Dark' : 'Light'}
      </span>
    </button>
  );
}