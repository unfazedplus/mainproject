import { Filter } from "lucide-react";
import { NewsletterCard } from "./NewsletterCard";
import type { Newsletter } from "../../types/newsletter";

interface MainContentProps {
  newsletters: Newsletter[];
  likedPosts: Set<number>;
  bookmarkedPosts: Set<number>;
  toggleLike: (postId: number) => void;
  toggleBookmark: (postId: number) => void;
  viewArticle: (articleId: number) => void;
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
    <div className="flex-1">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Latest Updates</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors duration-200">
          <Filter className="w-4 h-4" />
          <span className="hidden sm:inline">Filter</span>
        </button>
      </div>
      
      {searchQuery && (
        <div className="mb-6 p-4 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg">
          <p className="text-sm text-primary-700 dark:text-primary-300">
            {filteredNewsletters.length === 0 
              ? `No posts found matching "${searchQuery}"` 
              : `Found ${filteredNewsletters.length} post${filteredNewsletters.length === 1 ? '' : 's'} matching "${searchQuery}"`
            }
          </p>
        </div>
      )}

      <div className="space-y-6">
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
      </div>
    </div>
  );
}
