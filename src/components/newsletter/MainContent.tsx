import { Filter } from "lucide-react";
import { NewsletterCard } from "./NewsletterCard";
import type { Newsletter } from "../../types/newsletter";

interface MainContentProps {
  newsletters: Newsletter[];
  likedPosts: Set<string>;
  bookmarkedPosts: Set<string>;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
  viewArticle: (articleId: string) => void;
  searchQuery: string;
  handleShare: (newsletter: Newsletter) => void;
}

export function MainContent({
  newsletters,
  likedPosts,
  bookmarkedPosts,
  toggleLike,
  toggleBookmark,
  viewArticle,
  searchQuery,
  handleShare
}: MainContentProps) {
  const filteredNewsletters = newsletters.filter(newsletter =>
    newsletter.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className="min-w-0 flex-1">
      <div className="mb-4 flex items-end justify-between gap-3 sm:mb-5 sm:gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-ink sm:text-3xl">Latest updates</h1>
          <p className="mt-1 text-xs text-ink-secondary sm:text-sm">News and announcements from across the company.</p>
        </div>
        <button className="btn-secondary shrink-0 px-3 text-sm sm:px-4">
          <Filter className="w-4 h-4" />
          <span className="hidden sm:inline">Filter</span>
        </button>
      </div>
      
      {searchQuery && (
        <div className="mb-6 p-4 bg-surface-50 dark:bg-surface-900/20 border border-primary-200 dark:border-primary-800 rounded-lg">
          <p className="text-sm text-ink-700 dark:text-ink-300">
            {filteredNewsletters.length === 0 
              ? `No posts found matching "${searchQuery}"` 
              : `Found ${filteredNewsletters.length} post${filteredNewsletters.length === 1 ? '' : 's'} matching "${searchQuery}"`
            }
          </p>
        </div>
      )}

      <div className="space-y-4 sm:space-y-5">
        {filteredNewsletters.map((newsletter, index) => (
          <div key={newsletter.id} className="animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
            <NewsletterCard
              newsletter={newsletter}
              isLiked={likedPosts.has(newsletter.id)}
              isBookmarked={bookmarkedPosts.has(newsletter.id)}
              onToggleLike={() => toggleLike(newsletter.id)}
              onToggleBookmark={() => toggleBookmark(newsletter.id)}
              onViewArticle={() => viewArticle(newsletter.id)}
              onShare={() => handleShare(newsletter)}
            />
          </div>
        ))}
        {filteredNewsletters.length === 0 && !searchQuery && (
          <div className="app-card px-4 py-8 text-center sm:px-6 sm:py-12">
            <h2 className="font-semibold text-ink">No newsletter posts yet</h2>
            <p className="mt-2 text-sm text-ink-secondary">Create the first update to get the conversation started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
