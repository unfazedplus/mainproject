import { Routes, Route } from 'react-router-dom';
import NewsletterPlatform from './NewsletterPlatform';
import { ErrorBoundary } from './ErrorBoundary';
import { InstallPrompt } from './InstallPrompt';
import { OfflineIndicator } from './OfflineIndicator';
import { PWAStatus } from './PWAStatus';

const App = () => {
  return (
    <>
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
      <PWAStatus />
    </>
  );
};

export default App;