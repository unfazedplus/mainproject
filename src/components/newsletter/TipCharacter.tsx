import { useState } from 'react';
import { X, Lightbulb } from 'lucide-react';

const tips = [
  "💡 Use keyboard shortcuts Ctrl+K to quickly search through posts!",
  "🚀 Tag your posts properly to help colleagues find relevant content faster.",
  "📝 Keep your post titles clear and descriptive for better engagement.",
  "🎯 Use the bookmark feature to save important posts for later reference.",
  "⭐ Like posts to show appreciation and boost team morale!",
  "🔍 Use specific keywords in your search to find exactly what you need.",
  "📊 Check the stats grid to see trending topics and engagement metrics.",
  "🎨 Upload images to make your posts more visually appealing.",
  "💬 Engage with comments to build stronger team connections.",
  "📅 Use the calendar to plan your content posting schedule.",
  "🏷️ Follow trending hashtags to stay updated on company initiatives.",
  "✨ Regular posting keeps the community active and informed!",
  "🎪 Share success stories to inspire and motivate your teammates.",
  "🔔 Adjust your notification settings to stay informed without overwhelm.",
  "🌟 Quality content gets more engagement than frequent low-value posts."
];

export function TipCharacter() {
  const [showTip, setShowTip] = useState(false);
  const [currentTip, setCurrentTip] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const generateTip = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setCurrentTip(randomTip);
    setShowTip(true);
    
    setTimeout(() => setIsAnimating(false), 300);
  };

  const closeTip = () => {
    setShowTip(false);
  };

  return (
    <>
      <div 
        className="group fixed bottom-20 right-4 z-40 cursor-pointer sm:bottom-6 sm:right-6"
        onClick={generateTip}
      >
        <div className={`relative ${isAnimating ? 'animate-bounce' : 'animate-bounce-gentle'}`}>
          <div className="gradient-orange-purple flex h-11 w-11 items-center justify-center rounded-full shadow-custom transition-shadow duration-200 hover:shadow-lg sm:h-14 sm:w-14">
            <Lightbulb className="h-5 w-5 text-white sm:h-6 sm:w-6" />
          </div>
          <div className="absolute -top-12 -left-8 bg-surface text-ink px-3 py-2 rounded-lg shadow-custom text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap border border-line">
            Click me for tips!
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-primary"></div>
          </div>
        </div>
      </div>

      {showTip && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={closeTip}
        >
          <div 
            className="w-full max-w-md animate-slide-up rounded-xl border border-line bg-surface shadow-custom"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line p-4 sm:p-6">
              <h3 className="flex items-center gap-2 text-base font-semibold text-ink sm:text-lg">
                <Lightbulb className="w-5 h-5 text-orange-500" />
                Tip of the Week
              </h3>
              <button 
                className="p-2 hover:bg-surface-secondary rounded-lg transition-colors duration-200"
                onClick={closeTip}
              >
                <X className="w-4 h-4 text-ink-muted" />
              </button>
            </div>
            
            <div className="p-4 sm:p-6">
              <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                {currentTip}
              </p>
            </div>
            
            <div className="p-4 pt-0 sm:p-6 sm:pt-0">
              <button 
                className="w-full gradient-orange-purple hover:opacity-90 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-custom flex items-center justify-center"
                onClick={generateTip}
              >
                Get Another Tip
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
