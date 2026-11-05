import { Routes, Route } from 'react-router-dom';
import NewsletterPlatform from './NewsletterPlatform';
import { ErrorBoundary } from './ErrorBoundary';
import { InstallPrompt } from './InstallPrompt';
import { OfflineIndicator } from './OfflineIndicator';
import { ToastProvider } from './ToastProvider';

const App = () => {
  return (
    <ToastProvider>
      <Routes>
        <Route 
          path="/*" 
          element={
            <ErrorBoundary>
              <NewsletterPlatform />
            </ErrorBoundary>
          } 
        />
      </Routes>
      <InstallPrompt />
      <OfflineIndicator />
    </ToastProvider>
  );
};

export default App;
