import { Search, Plus, Bell, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ThemeToggle } from '../ThemeToggle';
import { Logo } from '../Logo';
import type { AccountSettings } from '../../types/newsletter';

interface HeaderProps {
  showProfile: boolean;
  setShowProfile: (show: boolean) => void;
  accountSettings?: AccountSettings;
  setAccountSettings?: (settings: AccountSettings) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showSearch?: boolean;
}

export function Header({ accountSettings, setAccountSettings, searchQuery, setSearchQuery, showSearch = true }: HeaderProps) {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-xl">
      <div className="app-container">
        <div className="flex min-h-[3.25rem] items-center justify-between gap-2 py-1 sm:min-h-14 sm:gap-3">
          <button onClick={() => navigate('/')} className="flex min-w-0 items-center gap-2 rounded-lg sm:gap-3" aria-label="Go to newsletter home">
            <Logo className="h-7 w-auto shrink-0 sm:h-8" />
            <div className="hidden h-5 w-px bg-line sm:block"></div>
            <span className="hidden truncate text-sm font-semibold text-ink sm:block">Staff Newsletter</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-3">
            {showSearch && (
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  placeholder="Search newsletters..."
                  className="app-input header-control w-64 pl-10 pr-4 lg:w-80"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}
            
            <button 
              className="btn-primary header-control px-2.5 sm:px-3.5"
              onClick={() => navigate('/create')}
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Create post</span>
            </button>
            
            <button className="icon-button header-icon-control hidden sm:inline-flex" aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </button>
            
            {accountSettings && setAccountSettings && (
              <ThemeToggle 
                accountSettings={accountSettings} 
                setAccountSettings={setAccountSettings}
                compact
              />
            )}
            
            <button 
              className="icon-button header-icon-control border-orange-200 bg-orange-50 text-orange-600 hover:bg-orange-100 dark:border-orange-900 dark:bg-orange-950/40"
              onClick={() => navigate('/profile')}
            >
              <User className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        {showSearch && (
          <div className="pb-2 md:hidden">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                placeholder="Search newsletters..."
                className="app-input header-control w-full pl-10 pr-4"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
