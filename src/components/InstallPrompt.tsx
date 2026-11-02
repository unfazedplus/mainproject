import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import type { BeforeInstallPromptEvent } from '../utils/pwa';

export function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      const installEvent = event as BeforeInstallPromptEvent;
      console.log('beforeinstallprompt event fired');
      installEvent.preventDefault();
      setDeferredPrompt(installEvent);
      setShowPrompt(true);
    };

    const handleAppInstalled = () => {
      console.log('PWA was installed');
      setShowPrompt(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    
    // Debug: Check if PWA criteria are met
    console.log('PWA Debug Info:');
    console.log('- HTTPS:', location.protocol === 'https:');
    console.log('- Service Worker:', 'serviceWorker' in navigator);
    console.log('- Manifest:', document.querySelector('link[rel="manifest"]'));
    
    // Show install prompt after 3 seconds for testing
    const timer = setTimeout(() => {
      if (!deferredPrompt && !sessionStorage.getItem('installPromptDismissed')) {
        console.log('No install prompt detected - showing manual prompt');
        setShowPrompt(true);
      }
    }, 3000);
    
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      clearTimeout(timer);
    };
  }, [deferredPrompt]);

  const handleInstall = async () => {
    if (deferredPrompt) {
      setIsInstalling(true);
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setShowPrompt(false);
        }
        setDeferredPrompt(null);
      } catch (error) {
        console.error('Installation failed:', error);
      } finally {
        setIsInstalling(false);
      }
    } else {
      // Fallback: Show instructions for manual installation
      alert('To install this app:\n\n' +
            'Chrome: Click the install icon in the address bar\n' +
            'Safari: Share > Add to Home Screen\n' +
            'Edge: Settings > Apps > Install this site as an app');
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    // Don't show again for this session
    sessionStorage.setItem('installPromptDismissed', 'true');
  };

  if (!showPrompt || sessionStorage.getItem('installPromptDismissed')) {
    return null;
  }

  return (
    <div className="fixed inset-x-3 bottom-3 z-[60] animate-slide-up sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-full sm:max-w-sm">
      <div className="app-card p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-900/30">
            <Download className="h-5 w-5 text-orange-600 dark:text-orange-300" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="mb-1 font-semibold text-ink">
              Install Newsletter App
            </h3>
            <p className="mb-4 text-sm leading-6 text-ink-secondary">
              Add to your home screen for quick access and offline reading!
            </p>
            <div className="flex flex-col gap-2 min-[380px]:flex-row">
              <button
                onClick={handleInstall}
                disabled={isInstalling}
                className="btn-primary flex-1 px-4 text-sm disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isInstalling ? 'Installing...' : 'Install'}
              </button>
              <button
                onClick={handleDismiss}
                className="btn-secondary px-4 text-sm"
              >
                Later
              </button>
            </div>
          </div>
          <button
            onClick={handleDismiss}
            className="icon-button h-9 min-h-9 w-9 shrink-0 border-transparent"
            aria-label="Dismiss install prompt"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
