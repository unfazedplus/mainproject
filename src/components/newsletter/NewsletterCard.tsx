import {
  User,
  Heart,
  MessageCircle,
  Share2,
  Eye,
  Bookmark,
} from "lucide-react";
import type { Newsletter } from "../../types/newsletter";

interface NewsletterCardProps {
  newsletter: Newsletter;
  isLiked: boolean;
  isBookmarked: boolean;
  onToggleLike: () => void;
  onToggleBookmark: () => void;
  onViewArticle: () => void;
  onShare: () => void;
}

export function NewsletterCard({
  newsletter,
  isLiked,
  isBookmarked,
  onToggleLike,
  onToggleBookmark,
  onViewArticle,
  onShare,
}: NewsletterCardProps) {
  return (
    <article className="app-card p-3.5 transition-colors hover:border-orange-300 sm:p-6">
      <div className="space-y-3 sm:space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex w-fit items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-300">
            {newsletter.category}
          </span>
          <div className="flex min-w-0 items-center gap-2 text-xs text-ink-secondary sm:text-sm">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500">
              <User className="w-3 h-3 text-white" />
            </div>
            <span className="truncate font-medium text-ink">{newsletter.author}</span>
            <span>•</span>
            <span>{newsletter.date}</span>
          </div>
        </div>

        <h2 
          className="cursor-pointer text-lg font-bold leading-snug tracking-tight text-ink transition-colors hover:text-orange-600 sm:text-2xl"
          onClick={onViewArticle}
        >
          {newsletter.title}
        </h2>

        <p className="line-clamp-3 text-sm leading-6 text-ink-secondary sm:text-base sm:leading-7">
          {newsletter.excerpt}
        </p>

        {newsletter.images && newsletter.images.length > 0 && (
          <div className="mt-4">
            {newsletter.images.length === 1 ? (
              <img 
                src={newsletter.images[0]} 
                alt="Post image" 
                className="h-44 w-full cursor-pointer rounded-xl object-cover transition-opacity hover:opacity-95 sm:h-72"
                onClick={onViewArticle}
              />
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {newsletter.images.slice(0, 4).map((image, index) => (
                  <img 
                    key={index}
                    src={image} 
                    alt={`Post image ${index + 1}`} 
                    className="h-20 w-full cursor-pointer rounded-xl object-cover transition-opacity duration-200 hover:opacity-90 sm:h-32"
                    onClick={onViewArticle}
                  />
                ))}
                {newsletter.images.length > 4 && (
                  <div 
                    className="flex h-20 w-full cursor-pointer items-center justify-center rounded-xl bg-surface-secondary transition-colors duration-200 hover:bg-surface-tertiary sm:h-32"
                    onClick={onViewArticle}
                  >
                    <span className="text-ink-secondary font-medium">
                      +{newsletter.images.length - 4}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {newsletter.tags.map((tag, index) => (
            <span 
              key={index} 
              className="inline-flex items-center rounded-full border border-line bg-surface-secondary px-2.5 py-1 text-xs font-medium text-ink-secondary"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-line pt-3 sm:gap-3 sm:pt-4">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={onToggleLike}
              className={`flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm transition-colors ${
                isLiked 
                  ? 'bg-red-100 text-red-600' 
                  : 'hover:bg-surface-secondary text-ink-secondary'
              }`}
            >
              <Heart className={`w-3 h-3 sm:w-4 sm:h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-xs sm:text-sm font-medium">{newsletter.likes}</span>
            </button>
            
            <button
              className="flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm text-ink-secondary transition-colors hover:bg-surface-secondary"
              onClick={onViewArticle}
            >
              <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-medium">{newsletter.comments}</span>
            </button>
            
            <button 
              className="flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm text-ink-secondary transition-colors hover:bg-surface-secondary"
              onClick={onShare}
            >
              <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-medium hidden sm:inline">Share</span>
            </button>
            
            <div className="hidden items-center gap-1.5 px-2 text-ink-muted sm:flex">
              <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm">{newsletter.views}</span>
            </div>
          </div>
          
          <button
            onClick={onToggleBookmark}
            className={`icon-button h-9 min-h-9 w-9 ${
              isBookmarked 
                ? 'bg-teal-100 text-teal-500' 
                : 'hover:bg-surface-secondary text-ink-secondary'
            }`}
          >
            <Bookmark className={`w-3 h-3 sm:w-4 sm:h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </article>
  );
}
