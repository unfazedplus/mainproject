export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="app-container py-4 sm:py-6">
        <div className="flex flex-col items-center justify-between gap-3 text-xs text-ink-muted sm:flex-row sm:gap-4 sm:text-sm">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 sm:justify-start">
            <a href="#" className="transition-colors hover:text-ink">Help</a>
            <a href="#" className="transition-colors hover:text-ink">Company</a>
            <a href="#" className="transition-colors hover:text-ink">Policies</a>
            <a href="#" className="transition-colors hover:text-ink">Terms</a>
          </div>
          <p className="text-center sm:text-right">© {currentYear} The Good Thing Company</p>
        </div>
      </div>
    </footer>
  );
};
