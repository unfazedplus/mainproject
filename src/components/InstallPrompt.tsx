import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';

export function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      console.log('beforeinstallprompt event fired');
      e.preventDefault();
      setDeferredPrompt(e);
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
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm z-50 animate-slide-up">
      <div className="bg-surface border border-line rounded-xl p-4 shadow-custom">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-orange-100 rounded-lg">
            <Download className="w-5 h-5 text-orange-500" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-ink mb-1">
              Install Newsletter App
            </h3>
            <p className="text-sm text-ink-secondary mb-3">
              Add to your home screen for quick access and offline reading!
            </p>
            <div className="flex gap-2">
              <button
                onClick={handleInstall}
                disabled={isInstalling}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                {isInstalling ? 'Installing...' : 'Install'}
              </button>
              <button
                onClick={handleDismiss}
                className="px-3 py-2 text-ink-secondary hover:bg-surface-secondary rounded-lg transition-colors"
              >
                Later
              </button>
            </div>
          </div>
          <button
            onClick={handleDismiss}
            className="p-1 text-ink-muted hover:text-ink-secondary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}