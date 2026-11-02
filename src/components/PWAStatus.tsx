import { useState, useEffect } from 'react';
import { Smartphone, Wifi, Shield } from 'lucide-react';

export function PWAStatus() {
  const [pwaStatus, setPwaStatus] = useState({
    isSecure: false,
    hasServiceWorker: false,
    hasManifest: false,
    isInstallable: false,
    isInstalled: false
  });
  
  const [hideStatus, setHideStatus] = useState(false);

  useEffect(() => {
    // Check if PWA status should be permanently hidden
    const shouldHide = localStorage.getItem('pwaStatusHidden') === 'true';
    if (shouldHide) {
      setHideStatus(true);
      return;
    }
    
    const checkPWAStatus = () => {
      const isSecure = location.protocol === 'https:' || location.hostname === 'localhost';
      const hasServiceWorker = 'serviceWorker' in navigator;
      const hasManifest = !!document.querySelector('link[rel="manifest"]');
      const isInstalled = window.matchMedia('(display-mode: standalone)').matches || 
                         (navigator as Navigator & { standalone?: boolean }).standalone === true;
      
      setPwaStatus({
        isSecure,
        hasServiceWorker,
        hasManifest,
        isInstallable: isSecure && hasServiceWorker && hasManifest,
        isInstalled
      });
      
      // Permanently hide if PWA is installed
      if (isInstalled) {
        localStorage.setItem('pwaStatusHidden', 'true');
        setTimeout(() => {
          setHideStatus(true);
        }, 2500);
      }
    };

    checkPWAStatus();
  }, []);

  if (import.meta.env.PROD || hideStatus) return null;

  return (
    <div className="fixed left-3 right-3 top-20 z-[55] rounded-xl border border-line bg-surface p-3 text-xs text-ink shadow-custom sm:left-auto sm:right-4 sm:w-64">
      <h4 className="mb-2 font-semibold">PWA Status</h4>
      <div className="space-y-1">
        <div className={`flex items-center gap-2 ${pwaStatus.isSecure ? 'text-green-600' : 'text-red-600'}`}>
          <Shield className="w-3 h-3" />
          <span>Secure Context: {pwaStatus.isSecure ? '✓' : '✗'}</span>
        </div>
        <div className={`flex items-center gap-2 ${pwaStatus.hasServiceWorker ? 'text-green-600' : 'text-red-600'}`}>
          <Wifi className="w-3 h-3" />
          <span>Service Worker: {pwaStatus.hasServiceWorker ? '✓' : '✗'}</span>
        </div>
        <div className={`flex items-center gap-2 ${pwaStatus.hasManifest ? 'text-green-600' : 'text-red-600'}`}>
          <Smartphone className="w-3 h-3" />
          <span>Manifest: {pwaStatus.hasManifest ? '✓' : '✗'}</span>
        </div>
        <div className={`font-semibold ${pwaStatus.isInstallable ? 'text-green-600' : 'text-orange-600'}`}>
          Installable: {pwaStatus.isInstallable ? '✓' : '✗'}
        </div>
      </div>
    </div>
  );
}
