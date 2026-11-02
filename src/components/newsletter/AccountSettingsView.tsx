import { Bell, Eye, EyeOff, Mail, Smartphone, Shield, Sun } from 'lucide-react';
import type { AccountSettings } from '../../types/newsletter';
import { ThemeToggle } from '../ThemeToggle';
import ThemeWrapper from '../ThemeWrapper';
import { ViewHeader } from './ViewHeader';

interface AccountSettingsViewProps {
  setCurrentView: (view: 'login' | 'home' | 'article' | 'create' | 'profile' | 'edit-profile' | 'settings') => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

export function AccountSettingsView({ setCurrentView, accountSettings, setAccountSettings }: AccountSettingsViewProps) {
  const toggleNotification = (type: 'email' | 'push' | 'newsletter') => {
    setAccountSettings({
      ...accountSettings,
      notifications: {
        ...accountSettings.notifications,
        [type]: !accountSettings.notifications[type]
      }
    });
  };

  const togglePrivacy = (type: 'profileVisible' | 'showActivity') => {
    setAccountSettings({
      ...accountSettings,
      privacy: {
        ...accountSettings.privacy,
        [type]: !accountSettings.privacy[type]
      }
    });
  };

  const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      type="button"
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        checked ? 'bg-orange-500' : 'bg-surface-secondary'
      }`}
      onClick={onChange}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  return (
    <ThemeWrapper>
      <ViewHeader
        title="Account Settings"
        onBack={() => setCurrentView('profile')}
        backLabel="Profile"
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
      />

      <main className="app-container-narrow app-page">
        <div className="mb-5 sm:mb-7">
          <h1 className="page-title">Account settings</h1>
          <p className="page-description">Manage appearance, notifications, and privacy preferences.</p>
        </div>
        <div className="space-y-5">
          {/* Theme Settings */}
          <div className="app-card p-4 sm:p-6">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink sm:mb-6 sm:text-xl">
              <Sun className="w-5 h-5 text-orange-500" />
              Appearance
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-ink">Theme</p>
                <p className="text-sm text-ink-muted">Choose between light and dark mode</p>
              </div>
              <ThemeToggle 
                accountSettings={accountSettings} 
                setAccountSettings={setAccountSettings} 
              />
            </div>
          </div>

          {/* Notification Settings */}
          <div className="app-card p-4 sm:p-6">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink sm:mb-6 sm:text-xl">
              <Bell className="w-5 h-5 text-teal-500" />
              Notifications
            </h3>
            <div className="space-y-5 sm:space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-ink-muted" />
                  <div>
                    <p className="font-medium text-ink">Email Notifications</p>
                    <p className="text-sm text-ink-muted">Receive updates via email</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={accountSettings.notifications.email}
                  onChange={() => toggleNotification('email')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-ink-muted" />
                  <div>
                    <p className="font-medium text-ink">Push Notifications</p>
                    <p className="text-sm text-ink-muted">Get notified on your device</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={accountSettings.notifications.push}
                  onChange={() => toggleNotification('push')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-ink-muted" />
                  <div>
                    <p className="font-medium text-ink">Newsletter Updates</p>
                    <p className="text-sm text-ink-muted">Weekly newsletter digest</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={accountSettings.notifications.newsletter}
                  onChange={() => toggleNotification('newsletter')}
                />
              </div>
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="app-card p-4 sm:p-6">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink sm:mb-6 sm:text-xl">
              <Shield className="w-5 h-5 text-orange-500" />
              Privacy
            </h3>
            <div className="space-y-5 sm:space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-ink-muted" />
                  <div>
                    <p className="font-medium text-ink">Profile Visibility</p>
                    <p className="text-sm text-ink-muted">Make your profile visible to others</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={accountSettings.privacy.profileVisible}
                  onChange={() => togglePrivacy('profileVisible')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <EyeOff className="w-5 h-5 text-ink-muted" />
                  <div>
                    <p className="font-medium text-ink">Show Activity</p>
                    <p className="text-sm text-ink-muted">Display your activity to others</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={accountSettings.privacy.showActivity}
                  onChange={() => togglePrivacy('showActivity')}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </ThemeWrapper>
  );
}
