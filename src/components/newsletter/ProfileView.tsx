import { useState } from 'react';
import {
  Bookmark,
  Calendar,
  Edit2,
  Eye,
  Heart,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Settings,
  User,
  X,
} from 'lucide-react';
import type { AccountSettings, Newsletter, UserProfile } from '../../types/newsletter';
import ThemeWrapper from '../ThemeWrapper';
import { ViewHeader } from './ViewHeader';

interface ProfileViewProps {
  setCurrentView: (view: 'login' | 'home' | 'article' | 'create' | 'profile' | 'edit-profile' | 'settings') => void;
  userProfile: UserProfile;
  currentUserId: string | null;
  bookmarkedPosts: Set<string>;
  newsletters: Newsletter[];
  viewArticle: (articleId: string) => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
  handleLogout: () => void;
}

export function ProfileView({
  setCurrentView,
  userProfile,
  currentUserId,
  bookmarkedPosts,
  newsletters,
  viewArticle,
  accountSettings,
  setAccountSettings,
  handleLogout,
}: ProfileViewProps) {
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const bookmarkedNewsletters = newsletters.filter((newsletter) => bookmarkedPosts.has(newsletter.id));
  const authoredPosts = newsletters.filter((newsletter) => newsletter.authorId === currentUserId).length;
  const authoredComments = newsletters.reduce(
    (total, newsletter) => total + (newsletter.commentsList || []).filter(
      (comment) => comment.userId === currentUserId,
    ).length,
    0,
  );

  return (
    <ThemeWrapper>
      <ViewHeader
        title="My Profile"
        onBack={() => setCurrentView('home')}
        backLabel="Home"
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
      />

      <main className="app-container app-page max-w-5xl">
        <section className="app-card p-4 sm:p-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-5">
            <button
              type="button"
              onClick={() => setShowPhotoModal(true)}
              className="shrink-0 rounded-full focus-visible:outline-offset-4"
              aria-label="View profile photo"
            >
              {userProfile.profilePicture ? (
                <img
                  src={userProfile.profilePicture}
                  alt={`${userProfile.name || 'User'} profile`}
                  className="h-20 w-20 rounded-full border-4 border-orange-100 object-cover transition-opacity hover:opacity-90 sm:h-28 sm:w-28"
                />
              ) : (
                <span className="gradient-orange-purple flex h-20 w-20 items-center justify-center rounded-full sm:h-28 sm:w-28">
                  <User className="h-10 w-10 text-white sm:h-12 sm:w-12" />
                </span>
              )}
            </button>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">{userProfile.department || 'Staff'}</p>
              <h1 className="mt-1.5 break-words text-xl font-bold tracking-tight text-ink sm:mt-2 sm:text-3xl">
                {userProfile.name || 'Your Name'}
              </h1>
              <p className="mt-1 text-ink-secondary">Staff member</p>
            </div>

            <button type="button" onClick={() => setCurrentView('edit-profile')} className="btn-primary w-full px-4 sm:w-auto">
              <Edit2 className="h-4 w-4" />
              Edit Profile
            </button>
          </div>
        </section>

        <div className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 md:grid-cols-2">
          <section className="app-card p-4 sm:p-6">
            <h2 className="text-lg font-semibold text-ink">Contact information</h2>
            <dl className="mt-5 space-y-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 dark:bg-orange-950/30">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <dt className="text-sm text-ink-muted">Email</dt>
                  <dd className="break-words font-medium text-ink">{userProfile.email || 'you@company.com'}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 dark:bg-orange-950/30">
                  <Calendar className="h-5 w-5" />
                </span>
                <div>
                  <dt className="text-sm text-ink-muted">Joined</dt>
                  <dd className="font-medium text-ink">{userProfile.joinedDate || 'Not available'}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 dark:bg-orange-950/30">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <dt className="text-sm text-ink-muted">Location</dt>
                  <dd className="break-words font-medium text-ink">{userProfile.location || 'Not specified'}</dd>
                </div>
              </div>
            </dl>
          </section>

          <section className="app-card p-4 sm:p-6">
            <h2 className="text-lg font-semibold text-ink">Activity</h2>
            <div className="mt-5 grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-surface-secondary py-5">
              {[
                [String(authoredPosts), 'Posts'],
                [String(authoredComments), 'Comments'],
                [String(bookmarkedPosts.size), 'Saved'],
              ].map(([value, label]) => (
                <div key={label} className="px-2 text-center">
                  <div className="text-xl font-bold text-orange-600 sm:text-2xl">{value}</div>
                  <div className="mt-1 text-xs text-ink-muted sm:text-sm">{label}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {bookmarkedNewsletters.length > 0 && (
          <section className="app-card mt-4 p-4 sm:mt-6 sm:p-6">
            <div className="flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-orange-600" />
              <h2 className="text-lg font-semibold text-ink">Bookmarked posts</h2>
              <span className="ml-auto text-sm text-ink-muted">{bookmarkedNewsletters.length}</span>
            </div>
            <div className="mt-5 grid gap-3">
              {bookmarkedNewsletters.map((newsletter) => (
                <button
                  type="button"
                  key={newsletter.id}
                  className="rounded-xl border border-line bg-surface-secondary p-4 text-left transition-colors hover:border-orange-300 hover:bg-orange-50/50 dark:hover:bg-orange-950/10"
                  onClick={() => viewArticle(newsletter.id)}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-900/30 dark:text-orange-300">
                      {newsletter.category}
                    </span>
                    <span className="text-xs text-ink-muted">{newsletter.date}</span>
                  </div>
                  <h3 className="mt-3 font-semibold text-ink">{newsletter.title}</h3>
                  <p className="mt-1 text-sm text-ink-secondary">By {newsletter.author}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                    <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5" /> {newsletter.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> {newsletter.comments}</span>
                    <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {newsletter.views}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="app-card mt-4 p-4 sm:mt-6 sm:p-6">
          <h2 className="text-lg font-semibold text-ink">Quick actions</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <button type="button" onClick={() => setCurrentView('create')} className="btn-secondary justify-start px-4 py-3">
              <Edit2 className="h-4 w-4 text-orange-600" />
              Create New Post
            </button>
            <button type="button" onClick={() => setCurrentView('settings')} className="btn-secondary justify-start px-4 py-3">
              <Settings className="h-4 w-4 text-orange-600" />
              Account Settings
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-11 items-center justify-start gap-2 rounded-xl border border-red-200 bg-surface px-4 py-3 font-semibold text-red-600 transition-colors hover:bg-red-50 dark:border-red-900/60 dark:hover:bg-red-950/20"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </section>
      </main>

      {showPhotoModal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowPhotoModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Profile photo"
        >
          <div className="relative flex max-h-[90vh] max-w-2xl items-center justify-center">
            <button
              type="button"
              onClick={() => setShowPhotoModal(false)}
              className="icon-button absolute right-2 top-2 z-10 border-white/20 bg-black/50 text-white hover:bg-black/70"
              aria-label="Close profile photo"
            >
              <X className="h-5 w-5" />
            </button>
            {userProfile.profilePicture ? (
              <img
                src={userProfile.profilePicture}
                alt={`${userProfile.name || 'User'} profile`}
                className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
                onClick={(event) => event.stopPropagation()}
              />
            ) : (
              <div
                className="gradient-orange-purple flex aspect-square w-[min(80vw,24rem)] items-center justify-center rounded-2xl shadow-2xl"
                onClick={(event) => event.stopPropagation()}
              >
                <User className="h-1/2 w-1/2 text-white" />
              </div>
            )}
          </div>
        </div>
      )}
    </ThemeWrapper>
  );
}
