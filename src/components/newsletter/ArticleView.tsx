import {
  Bookmark,
  Eye,
  Heart,
  Loader2,
  MessageCircle,
  Send,
  Share2,
  Trash2,
  User,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { AccountSettings, Newsletter } from '../../types/newsletter';
import ThemeWrapper from '../ThemeWrapper';
import { ViewHeader } from './ViewHeader';

interface ArticleViewProps {
  article: Newsletter;
  likedPosts: Set<string>;
  bookmarkedPosts: Set<string>;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => Promise<void>;
  newComment: string;
  setNewComment: (comment: string) => void;
  handleAddComment: (postId: string) => Promise<void>;
  handleDeleteComment: (postId: string, commentId: string) => Promise<void>;
  isBookmarkSaving: boolean;
  isSubmittingComment: boolean;
  deletingCommentId: string | null;
  setCurrentView: (view: 'login' | 'home' | 'article' | 'create') => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

export function ArticleView({
  article,
  likedPosts,
  bookmarkedPosts,
  toggleLike,
  toggleBookmark,
  newComment,
  setNewComment,
  handleAddComment,
  handleDeleteComment,
  isBookmarkSaving,
  isSubmittingComment,
  deletingCommentId,
  accountSettings,
  setAccountSettings,
}: ArticleViewProps) {
  const navigate = useNavigate();

  return (
    <ThemeWrapper>
      <ViewHeader
        title="Staff Newsletter"
        onBack={() => navigate('/')}
        backLabel="Newsletter"
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
      />

      <main className="app-container-narrow app-page">
        <article className="app-card overflow-hidden p-4 sm:p-8 lg:p-10">
          <header className="border-b border-line pb-5 sm:pb-7">
            <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-900/30 dark:text-orange-300">
              {article.category}
            </span>
            <h1 className="mt-3 text-[1.375rem] font-bold leading-tight tracking-tight text-ink sm:mt-4 sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-3 text-base leading-7 text-ink-secondary sm:mt-4 sm:text-xl sm:leading-8">
              {article.excerpt}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-secondary sm:mt-6 sm:gap-x-4 sm:gap-y-3 sm:text-sm">
              <div className="flex min-w-0 items-center gap-2">
                <span className="gradient-orange-purple flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                  <User className="h-4 w-4 text-white" />
                </span>
                <span className="min-w-0">
                  <span className="font-semibold text-ink">{article.author}</span>
                  {article.role && <span className="ml-1">· {article.role}</span>}
                </span>
              </div>
              <span>{article.date}</span>
              <span className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" />
                {article.views} views
              </span>
            </div>
          </header>

          <div className="space-y-5 py-5 text-sm leading-6 text-ink-secondary sm:space-y-6 sm:py-7 sm:text-lg sm:leading-8">
            <p>
              Our product team has been working tirelessly to bring you the most innovative features that will
              improve how our customers discover and purchase quality products. The upcoming quarter promises to
              be our most exciting yet.
            </p>
            <section>
              <h2 className="text-lg font-bold text-ink sm:text-2xl">Key highlights</h2>
              <ul className="mt-4 space-y-3">
                {[
                  'AI-powered product recommendations based on customer behavior',
                  'Enhanced vendor dashboard with real-time analytics',
                  'Mobile app redesign for an improved user experience',
                ].map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-line py-4">
            <div className="flex flex-wrap items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => toggleLike(article.id)}
                className={`btn-ghost px-3 text-sm ${
                  likedPosts.has(article.id) ? 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-300' : ''
                }`}
                aria-pressed={likedPosts.has(article.id)}
                aria-label="Like article"
              >
                <Heart className={`h-4 w-4 ${likedPosts.has(article.id) ? 'fill-current' : ''}`} />
                {article.likes}
              </button>
              <button type="button" className="btn-ghost px-3 text-sm" aria-label="View comments">
                <MessageCircle className="h-4 w-4" />
                {article.comments}
              </button>
              <button type="button" className="btn-ghost px-3 text-sm">
                <Share2 className="h-4 w-4" />
                <span className="hidden sm:inline">Share</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => toggleBookmark(article.id)}
              disabled={isBookmarkSaving}
              className={`icon-button ${bookmarkedPosts.has(article.id) ? 'border-orange-300 bg-orange-50 text-orange-600 dark:bg-orange-950/30' : ''}`}
              aria-pressed={bookmarkedPosts.has(article.id)}
              aria-label="Bookmark article"
            >
              {isBookmarkSaving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Bookmark className={`h-4 w-4 ${bookmarkedPosts.has(article.id) ? 'fill-current' : ''}`} />
              )}
            </button>
          </div>

          <section className="pt-6 sm:pt-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-ink">Comments</h2>
                <p className="mt-1 text-sm text-ink-secondary">Join the conversation with your team.</p>
              </div>
              <span className="text-sm font-medium text-ink-muted">{article.comments}</span>
            </div>

            <div className="flex items-stretch gap-2 sm:gap-3">
              <input
                type="text"
                value={newComment}
                onChange={(event) => setNewComment(event.target.value)}
                className="app-input min-w-0 px-4 py-3"
                placeholder="Add a comment..."
                aria-label="New comment"
              />
              <button
                type="button"
                onClick={() => handleAddComment(article.id)}
                disabled={!newComment.trim() || isSubmittingComment}
                className="btn-primary shrink-0 px-4 disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-tertiary disabled:text-ink-muted disabled:shadow-none"
                aria-label="Post comment"
              >
                {isSubmittingComment ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span className="hidden sm:inline">{isSubmittingComment ? 'Posting...' : 'Post'}</span>
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {article.commentsList?.map((comment) => (
                <div key={comment.id} className="flex gap-3 rounded-xl border border-line bg-surface-secondary p-4">
                  <div className="gradient-orange-vibrant flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-semibold text-ink">{comment.author}</span>
                      <span className="text-xs text-ink-muted">{comment.date}</span>
                    </div>
                    <p className="mt-1 break-words text-sm leading-6 text-ink-secondary">{comment.text}</p>
                  </div>
                  {comment.isOwn && (
                    <button
                      type="button"
                      onClick={() => handleDeleteComment(article.id, comment.id)}
                      disabled={deletingCommentId !== null}
                      className="icon-button h-10 min-h-10 w-10 shrink-0 border-transparent text-ink-muted hover:text-red-500"
                      aria-label="Delete comment"
                    >
                      {deletingCommentId === comment.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
    </ThemeWrapper>
  );
}
