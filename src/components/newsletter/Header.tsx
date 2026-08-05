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
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-line shadow-custom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Logo className="w-14 h-14" />
            <div className="w-px h-4 sm:h-6 bg-gray-300 dark:bg-gray-600"></div>
            <span className="text-xs sm:text-sm md:text-lg font-semibold text-ink truncate">Staff Newsletter</span>
          </div>
          
          <div className="flex items-center space-x-3">
            {showSearch && (
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-ink-muted" />
              <input 
                type="text" 
                placeholder="Search newsletters..."
                className="pl-10 pr-4 py-2 w-64 lg:w-80 bg-surface-secondary border border-line rounded-xl text-ink placeholder-text-ink-muted focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            )}
            
            <button 
              className="bg-orange-500 hover:bg-orange-600 text-white flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg sm:rounded-xl text-sm sm:text-base font-medium transition-all duration-200 shadow-custom hover:shadow-lg transform hover:scale-105" 
              onClick={() => navigate('/create')}
            >
              <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline text-xs sm:text-sm">Create</span>
            </button>
            
            <button className="p-1 sm:p-2 rounded-lg sm:rounded-xl bg-surface-secondary hover:bg-surface-tertiary text-ink-secondary transition-all duration-200 shadow-custom">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            
            {accountSettings && setAccountSettings && (
              <ThemeToggle 
                accountSettings={accountSettings} 
                setAccountSettings={setAccountSettings}
                  compact
              />
            )}
            
            <button 
              className="p-1 sm:p-2 rounded-lg sm:rounded-xl gradient-orange-purple hover:opacity-90 text-white transition-all duration-200 shadow-custom transform hover:scale-105"
              onClick={() => navigate('/profile')}
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
        
        {showSearch && (
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-ink-muted" />
            <input 
              type="text" 
              placeholder="Search newsletters..."
              className="pl-10 pr-4 py-2 w-full bg-surface-secondary border border-line rounded-xl text-ink placeholder-text-ink-muted focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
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
