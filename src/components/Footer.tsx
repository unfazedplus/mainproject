export const Footer = () => {
  return (
    <footer className="bg-surface-secondary border-t border-line mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-between items-center gap-3 sm:gap-2 text-xs sm:text-sm text-ink-secondary">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-6">
            <a href="#" className="hover:text-ink transition-colors">Help & Information</a>
            <a href="#" className="hover:text-ink transition-colors">Why Good?</a>
            <a href="#" className="hover:text-ink transition-colors">Follow Us</a>
            <a href="#" className="hover:text-ink transition-colors">Policies</a>
            <a href="#" className="hover:text-ink transition-colors">Terms of Use</a>
          </div>
          <div className="text-center sm:text-right">
            <span>Copyright © 2025 The Good Thing Company. All Rights Reserved.</span>
            <span className="ml-2 font-semibold">THE THINGS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
