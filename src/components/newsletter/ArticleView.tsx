import {
  Bell,
  User,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Send,
  Trash2,
  ArrowLeft,
  Eye
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import type { Newsletter, AccountSettings } from "../../types/newsletter";
import { ThemeToggle } from "../ThemeToggle";
import { Logo } from "../Logo";
import ThemeWrapper from "../ThemeWrapper";

interface ArticleViewProps {
  article: Newsletter;
  likedPosts: Set<number>;
  bookmarkedPosts: Set<number>;
  toggleLike: (postId: number) => void;
  toggleBookmark: (postId: number) => void;
  newComment: string;
  setNewComment: (comment: string) => void;
  handleAddComment: (postId: number) => void;
  handleDeleteComment: (postId: number, commentId: number) => void;
  setCurrentView: (view: "login" | "home" | "article" | "create") => void;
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

  accountSettings,
  setAccountSettings
}: ArticleViewProps) {
  const navigate = useNavigate();
  const commentInputRef = useRef<HTMLInputElement>(null);
  
  // Maintain focus on the input field
  useEffect(() => {
    if (commentInputRef.current) {
      commentInputRef.current.focus();
    }
  }, [newComment]);
  return (
    <ThemeWrapper>
      <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-line shadow-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/')} className="flex items-center hover:opacity-80 transition-opacity duration-200">
                <Logo width={56} height={56} />
              </button>
              <div className="hidden sm:block w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
              <span className="hidden sm:block text-lg font-semibold text-ink">Staff Newsletter</span>
            </div>
            <div className="flex items-center space-x-3">
              <button className="p-2 rounded-xl bg-surface-secondary hover:bg-surface-tertiary text-ink-secondary transition-colors duration-200 shadow-custom">
                <Bell className="w-5 h-5" />
              </button>
              <ThemeToggle 
                accountSettings={accountSettings} 
                setAccountSettings={setAccountSettings}
              />
              <div className="w-8 h-8 gradient-orange-purple rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button 
          onClick={() => navigate('/')} 
          className="mb-6 flex items-center gap-2 px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors duration-200 shadow-custom text-sm font-medium min-h-0 min-w-0"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Newsletter
        </button>

        <article className="bg-surface border border-line rounded-xl shadow-custom hover:shadow-lg transition-all duration-200 p-8">
          <div className="mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-500 mb-4">
              {article.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-ink mb-4 leading-tight">{article.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-ink-secondary">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 gradient-orange-purple rounded-full flex items-center justify-center">
                  <User className="w-3 h-3 text-white" />
                </div>
                <span className="font-medium">{article.author}</span>
                {article.role && <span>• {article.role}</span>}
              </div>
              <span>•</span>
              <span>{article.date}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>{article.views} views</span>
              </div>
            </div>
          </div>

          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-xl text-ink-secondary leading-relaxed mb-6">{article.excerpt}</p>
            <p className="text-ink-secondary leading-relaxed mb-6">
              Our product team has been working tirelessly to bring you the most
              innovative features that will revolutionize how our customers
              discover and purchase quality products. The upcoming quarter
              promises to be our most exciting yet.
            </p>
            <h2 className="text-2xl font-bold text-ink mb-4">Key Highlights</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-ink-secondary">
                  AI-powered product recommendations based on customer behavior
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-violet-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-ink-secondary">Enhanced vendor dashboard with real-time analytics</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-ink-secondary">Mobile app redesign for improved user experience</span>
              </li>
            </ul>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-line mb-8">
            <div className="flex items-center gap-4">
              <button
                onClick={() => toggleLike(article.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  likedPosts.has(article.id)
                    ? 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                <Heart className={`w-4 h-4 ${likedPosts.has(article.id) ? 'fill-current' : ''}`} />
                <span className="text-sm font-medium">
                  {article.likes + (likedPosts.has(article.id) ? 1 : 0)}
                </span>
              </button>
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors duration-200">
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm font-medium">{article.comments}</span>
              </button>
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors duration-200">
                <Share2 className="w-4 h-4" />
                <span className="text-sm font-medium">Share</span>
              </button>
            </div>
            <button
              onClick={() => toggleBookmark(article.id)}
              className={`p-2 rounded-lg transition-all duration-200 ${
                bookmarkedPosts.has(article.id)
                  ? 'bg-surface-secondary-50 dark:bg-surface-secondary-900/30 text-ink-secondary-600 dark:text-ink-secondary-400'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${bookmarkedPosts.has(article.id) ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="border-t border-line pt-8">
            <h3 className="text-xl font-bold text-ink mb-6">Comments ({article.comments})</h3>

            <div className="mb-6">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  ref={commentInputRef}
                  className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                  placeholder="Add a comment..."
                />
                <button
                  onClick={() => handleAddComment(article.id)}
                  disabled={!newComment.trim()}
                  className="px-4 py-3 bg-surface-500 hover:bg-surface-600 disabled:bg-gray-300 disabled:dark:bg-gray-600 text-white rounded-lg transition-colors duration-200 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {article.commentsList &&
                article.commentsList.map((comment) => (
                  <div key={comment.id} className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <div className="w-8 h-8 gradient-orange-vibrant rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-900 dark:text-white">{comment.author}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{comment.date}</span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300">{comment.text}</p>
                    </div>
                    {comment.author === "You" && (
                      <button
                        onClick={() =>
                          handleDeleteComment(article.id, comment.id)
                        }
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-200"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </article>
      </div>
    </ThemeWrapper>
  );
}
