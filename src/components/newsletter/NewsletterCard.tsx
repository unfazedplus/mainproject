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
    <article className="bg-surface border border-line p-3 sm:p-6 rounded-lg sm:rounded-xl shadow-custom hover:shadow-lg hover:border-orange-500 transition-all duration-200">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-500">
            {newsletter.category}
          </span>
          <div className="flex items-center gap-2 text-sm text-ink-secondary">
            <div className="w-6 h-6 gradient-orange-purple rounded-full flex items-center justify-center">
              <User className="w-3 h-3 text-white" />
            </div>
            <span className="font-medium">{newsletter.author}</span>
            <span>•</span>
            <span>{newsletter.date}</span>
          </div>
        </div>

        <h2 
          className="text-xl sm:text-2xl font-bold text-ink cursor-pointer hover:text-orange-500 transition-colors duration-200 line-clamp-2"
          onClick={onViewArticle}
        >
          {newsletter.title}
        </h2>

        <p className="text-ink-secondary line-clamp-3">
          {newsletter.excerpt}
        </p>

        {newsletter.images && newsletter.images.length > 0 && (
          <div className="mt-4">
            {newsletter.images.length === 1 ? (
              <img 
                src={newsletter.images[0]} 
                alt="Post image" 
                className="w-full h-48 sm:h-64 object-cover rounded-xl cursor-pointer hover:opacity-90 transition-opacity duration-200"
                onClick={onViewArticle}
              />
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {newsletter.images.slice(0, 4).map((image, index) => (
                  <img 
                    key={index}
                    src={image} 
                    alt={`Post image ${index + 1}`} 
                    className="w-full h-24 sm:h-32 object-cover rounded-xl cursor-pointer hover:opacity-90 transition-opacity duration-200"
                    onClick={onViewArticle}
                  />
                ))}
                {newsletter.images.length > 4 && (
                  <div 
                    className="w-full h-24 sm:h-32 bg-surface-secondary rounded-xl flex items-center justify-center cursor-pointer hover:bg-surface-tertiary transition-colors duration-200"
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
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-violet-100 text-violet-500 hover:bg-purple-200 transition-colors duration-200 cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-line">
          <div className="flex items-center gap-4">
            <button
              onClick={onToggleLike}
              className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl transition-all duration-200 ${
                isLiked 
                  ? 'bg-red-100 text-red-600' 
                  : 'hover:bg-surface-secondary text-ink-secondary'
              }`}
            >
              <Heart className={`w-3 h-3 sm:w-4 sm:h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-xs sm:text-sm font-medium">{newsletter.likes + (isLiked ? 1 : 0)}</span>
            </button>
            
            <button
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl hover:bg-surface-secondary text-ink-secondary transition-colors duration-200"
              onClick={onViewArticle}
            >
              <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-medium">{newsletter.comments}</span>
            </button>
            
            <button 
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl hover:bg-surface-secondary text-ink-secondary transition-colors duration-200" 
              onClick={onShare}
            >
              <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-medium hidden sm:inline">Share</span>
            </button>
            
            <div className="flex items-center gap-1 sm:gap-2 text-ink-muted">
              <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm">{newsletter.views}</span>
            </div>
          </div>
          
          <button
            onClick={onToggleBookmark}
            className={`p-1 sm:p-2 rounded-lg sm:rounded-xl transition-all duration-200 ${
              isBookmarked 
                ? 'bg-violet-100 text-violet-500' 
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
