import type { AccountSettings } from '../types/newsletter';

type AppTheme = AccountSettings['theme'];

const THEME_COLORS: Record<AppTheme, string> = {
  light: '#f6f7f9',
  dark: '#0b1220',
};

export function applyDocumentTheme(theme: AppTheme) {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(theme);

  document
    .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    ?.setAttribute('content', THEME_COLORS[theme]);
}
