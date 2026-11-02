import type { ReactNode } from 'react';

/**
 * Provides background and text color based on the current theme (dark or light using class on <html>).
 * Uses white as dominant color with orange and purple accents.
 */
export default function ThemeWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell w-full text-ink transition-colors duration-200">
      {children}
    </div>
  );
}
