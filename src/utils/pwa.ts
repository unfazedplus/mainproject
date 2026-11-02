// PWA utilities for installation and offline handling

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export interface StoredOfflineAction {
  id: number;
  timestamp: string;
  [key: string]: unknown;
}

class PWAManager {
  private deferredPrompt: BeforeInstallPromptEvent | null = null;
  private isInstalled = false;

  constructor() {
    this.init();
  }

  private init() {
    // Service worker is handled by Vite PWA plugin

    // Listen for install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e as BeforeInstallPromptEvent;
    });

    // Check if already installed
    window.addEventListener('appinstalled', () => {
      this.isInstalled = true;
      this.deferredPrompt = null;
    });
  }

  canInstall(): boolean {
    return this.deferredPrompt !== null && !this.isInstalled;
  }

  async install(): Promise<boolean> {
    if (!this.deferredPrompt) {
      return false;
    }

    this.deferredPrompt.prompt();
    const { outcome } = await this.deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      this.deferredPrompt = null;
      return true;
    }
    
    return false;
  }

  isOnline(): boolean {
    return navigator.onLine;
  }

  // Store data for offline sync
  async storeOfflineAction(action: Record<string, unknown>): Promise<void> {
    const actions = this.getOfflineActions();
    actions.push({
      ...action,
      id: Date.now(),
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('offlineActions', JSON.stringify(actions));
  }

  getOfflineActions(): StoredOfflineAction[] {
    try {
      return JSON.parse(localStorage.getItem('offlineActions') || '[]') as StoredOfflineAction[];
    } catch {
      return [];
    }
  }

  clearOfflineActions(): void {
    localStorage.removeItem('offlineActions');
  }
}

export const pwaManager = new PWAManager();
