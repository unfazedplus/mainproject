import type { ReactNode } from 'react';

/**
 * Provides background and text color based on the current theme (dark or light using class on <html>).
 * Uses white as dominant color with orange and purple accents.
 */
export default function ThemeWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full transition-all duration-300 bg-primary text-primary">
      {children}
    </div>
  );
}
