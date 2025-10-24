export const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-wrap justify-between items-center text-sm text-gray-600 dark:text-gray-400">
          <div className="flex space-x-6">
            <a href="#" className="hover:text-gray-900 dark:hover:text-gray-200">Help & Information</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-gray-200">Why Good?</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-gray-200">Follow Us</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-gray-200">Policies</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-900 dark:hover:text-gray-200">Terms of Use</a>
          </div>
          <div className="mt-2 sm:mt-0">
            <span>Copyright © 2025 The Good Thing Company. All Rights Reserved.</span>
            <span className="ml-2 font-semibold">THE THINGS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};