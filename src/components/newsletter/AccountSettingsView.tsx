import { Bell, Eye, EyeOff, Mail, Smartphone, Shield, ArrowLeft, Sun } from 'lucide-react';
import type { AccountSettings } from '../../types/newsletter';
import { ThemeToggle } from '../ThemeToggle';
import { Logo } from '../Logo';
import ThemeWrapper from '../ThemeWrapper';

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
        checked ? 'bg-orange-primary' : 'bg-secondary'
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
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary/95 backdrop-blur-md border-b border-custom shadow-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button onClick={() => setCurrentView('profile')} className="flex items-center">
                <Logo className="w-14 h-14" />
              </button>
              <div className="hidden sm:block w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
              <span className="hidden sm:block text-lg font-semibold text-primary">Account Settings</span>
            </div>
            <button 
              onClick={() => setCurrentView('profile')} 
              className="flex items-center gap-2 px-4 py-2 bg-orange-primary hover:bg-orange-600 text-white rounded-xl transition-colors shadow-custom"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Profile
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Theme Settings */}
          <div className="bg-primary border border-custom rounded-xl p-6 shadow-custom">
            <h3 className="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
              <Sun className="w-5 h-5 text-orange-primary" />
              Appearance
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-primary">Theme</p>
                <p className="text-sm text-muted">Choose between light and dark mode</p>
              </div>
              <ThemeToggle 
                accountSettings={accountSettings} 
                setAccountSettings={setAccountSettings} 
              />
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-primary border border-custom rounded-xl p-6 shadow-custom">
            <h3 className="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
              <Bell className="w-5 h-5 text-purple-primary" />
              Notifications
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-muted" />
                  <div>
                    <p className="font-medium text-primary">Email Notifications</p>
                    <p className="text-sm text-muted">Receive updates via email</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={accountSettings.notifications.email}
                  onChange={() => toggleNotification('email')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-muted" />
                  <div>
                    <p className="font-medium text-primary">Push Notifications</p>
                    <p className="text-sm text-muted">Get notified on your device</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={accountSettings.notifications.push}
                  onChange={() => toggleNotification('push')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted" />
                  <div>
                    <p className="font-medium text-primary">Newsletter Updates</p>
                    <p className="text-sm text-muted">Weekly newsletter digest</p>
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
          <div className="bg-primary border border-custom rounded-xl p-6 shadow-custom">
            <h3 className="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-orange-primary" />
              Privacy
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-muted" />
                  <div>
                    <p className="font-medium text-primary">Profile Visibility</p>
                    <p className="text-sm text-muted">Make your profile visible to others</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={accountSettings.privacy.profileVisible}
                  onChange={() => togglePrivacy('profileVisible')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <EyeOff className="w-5 h-5 text-muted" />
                  <div>
                    <p className="font-medium text-primary">Show Activity</p>
                    <p className="text-sm text-muted">Display your activity to others</p>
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
      </div>
    </ThemeWrapper>
  );
}