import { useState } from 'react';
import { User, Mail, Calendar, MapPin, Edit2, Settings, LogOut, Bookmark, Eye, MessageCircle, Heart, X } from 'lucide-react';
import type { UserProfile, Newsletter, AccountSettings } from '../../types/newsletter';
import { ThemeToggle } from '../ThemeToggle';
import { Logo } from '../Logo';
import ThemeWrapper from '../ThemeWrapper';

interface ProfileViewProps {
  setCurrentView: (view: 'login' | 'home' | 'article' | 'create' | 'profile' | 'edit-profile' | 'settings') => void;
  userProfile: UserProfile;
  bookmarkedPosts: Set<number>;
  newsletters: Newsletter[];
  viewArticle: (articleId: number) => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
  handleLogout: () => void;
}

export function ProfileView({ 
  setCurrentView, 
  userProfile, 
  bookmarkedPosts, 
  newsletters, 
  viewArticle, 
  accountSettings, 
  setAccountSettings,
  handleLogout
}: ProfileViewProps) {
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const bookmarkedNewsletters = newsletters.filter(newsletter => bookmarkedPosts.has(newsletter.id));
  
  // Function to get the actual profile picture URL

  return (
    <ThemeWrapper>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-line shadow-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button onClick={() => setCurrentView('home')} className="flex items-center">
                <Logo className="w-14 h-14" />
              </button>
              <div className="w-px h-4 sm:h-6 bg-gray-300 dark:bg-gray-600"></div>
              <span className="text-xs sm:text-sm md:text-lg font-semibold text-ink truncate">My Profile</span>
            </div>
            <div className="flex items-center space-x-3">
              <ThemeToggle 
                accountSettings={accountSettings} 
                setAccountSettings={setAccountSettings}
              />
              <button 
                onClick={() => setCurrentView('home')} 
                className="px-2 sm:px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg sm:rounded-xl text-xs sm:text-sm transition-colors shadow-custom"
              >
                <span className="hidden xs:inline">Back to </span>Home
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-surface border border-line rounded-xl p-8 mb-8 shadow-custom">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="relative">
              {userProfile.profilePicture ? (
                <img 
                  src={userProfile.profilePicture}
                  alt="Profile" 
                  className="w-24 h-24 rounded-full object-cover border-4 border-orange-200 cursor-pointer hover:opacity-80 transition-opacity duration-200"
                  onClick={() => setShowPhotoModal(true)}
                />
              ) : (
                <div className="w-24 h-24 gradient-orange-purple rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity duration-200"
                     onClick={() => setShowPhotoModal(true)}>
                  <User className="w-12 h-12 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-3xl font-bold text-ink mb-2">
                {userProfile.name || 'Your Name'}
              </h1>
              <p className="text-lg text-ink-secondary mb-1">Staff Member</p>
              <p className="text-orange-500 font-medium">{userProfile.department}</p>
            </div>
            <button 
              onClick={() => setCurrentView('edit-profile')}
              className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors shadow-custom"
            >
              <Edit2 className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="bg-surface border border-line rounded-xl p-6 shadow-custom">
          <h2 className="text-xl font-semibold text-ink mb-6">Contact Information</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-sm text-ink-muted">Email</p>
                <p className="font-medium text-ink">{userProfile.email || 'you@company.com'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-teal-500" />
              <div>
                <p className="text-sm text-ink-muted">Joined</p>
                <p className="font-medium text-ink">{userProfile.joinedDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-sm text-ink-muted">Location</p>
                <p className="font-medium text-ink">{userProfile.location || 'Not specified'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Stats */}
        <div className="bg-surface border border-line rounded-xl p-6 shadow-custom">
          <h2 className="text-xl font-semibold text-ink mb-6">Activity</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">5</div>
              <div className="text-sm text-ink-muted">Posts Created</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-teal-500">24</div>
              <div className="text-sm text-ink-muted">Comments</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">{bookmarkedPosts.size}</div>
              <div className="text-sm text-ink-muted">Bookmarked</div>
            </div>
          </div>
        </div>
        </div>

        {/* Bookmarked Posts */}
      {bookmarkedNewsletters.length > 0 && (
        <div className="mt-8 bg-surface border border-line rounded-xl p-6 shadow-custom">
          <h2 className="text-xl font-semibold text-ink mb-6 flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-teal-500" />
            Bookmarked Posts ({bookmarkedNewsletters.length})
          </h2>
          <div className="grid gap-4">
            {bookmarkedNewsletters.map((newsletter) => (
              <div 
                key={newsletter.id} 
                className="border border-line rounded-xl p-4 hover:border-orange-500 transition-colors cursor-pointer bg-surface-secondary"
                onClick={() => viewArticle(newsletter.id)}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-medium text-orange-500 bg-orange-100 px-3 py-1 rounded-full">
                    {newsletter.category}
                  </span>
                  <span className="text-xs text-ink-muted">{newsletter.date}</span>
                </div>
                <h3 className="font-semibold text-ink mb-1 hover:text-orange-500 transition-colors">
                  {newsletter.title}
                </h3>
                <p className="text-sm text-ink-secondary mb-3">By {newsletter.author}</p>
                <div className="flex items-center gap-4 text-xs text-ink-muted">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3" /> {newsletter.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" /> {newsletter.comments}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" /> {newsletter.views}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-8 bg-surface border border-line rounded-xl p-6 shadow-custom">
        <h2 className="text-xl font-semibold text-ink mb-6">Quick Actions</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <button 
            onClick={() => setCurrentView('create')}
            className="flex items-center gap-3 p-4 border border-line rounded-xl hover:border-orange-500 hover:bg-orange-100 transition-colors"
          >
            <Edit2 className="w-5 h-5 text-orange-500" />
            <span className="font-medium text-ink">Create New Post</span>
          </button>
          <button 
            onClick={() => setCurrentView('settings')}
            className="flex items-center gap-3 p-4 border border-line rounded-xl hover:border-teal-500 hover:bg-teal-100 transition-colors"
          >
            <Settings className="w-5 h-5 text-teal-500" />
            <span className="font-medium text-ink">Account Settings</span>
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 p-4 border border-red-200 rounded-xl hover:border-red-300 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5 text-red-500" />
            <span className="font-medium text-red-600">Sign Out</span>
          </button>
        </div>
      </div>
      </div>

      {/* Photo Modal */}
      {showPhotoModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setShowPhotoModal(false)}
        >
          <div className="relative max-w-2xl max-h-[90vh] p-4">
            <button 
              onClick={() => setShowPhotoModal(false)}
              className="absolute -top-2 -right-2 z-10 p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            {userProfile.profilePicture ? (
              <img 
                src={userProfile.profilePicture} 
                alt="Profile" 
                className="max-w-full max-h-full rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <div 
                className="w-96 h-96 gradient-orange-purple rounded-lg flex items-center justify-center shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <User className="w-48 h-48 text-white" />
              </div>
            )}
          </div>
        </div>
      )}
    </ThemeWrapper>
  );
}