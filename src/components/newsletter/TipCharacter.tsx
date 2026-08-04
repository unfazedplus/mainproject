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
        className="fixed bottom-6 right-6 z-40 cursor-pointer group"
        onClick={generateTip}
      >
        <div className={`relative ${isAnimating ? 'animate-bounce' : 'animate-bounce-gentle'}`}>
          <div className="w-14 h-14 gradient-orange-purple rounded-full flex items-center justify-center shadow-custom hover:shadow-lg transform hover:scale-110 transition-all duration-200">
            <Lightbulb className="w-6 h-6 text-white" />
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
            className="bg-surface rounded-xl shadow-custom max-w-md w-full animate-slide-up border border-line"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-line">
              <h3 className="text-lg font-semibold text-ink flex items-center gap-2">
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
            
            <div className="p-6">
              <p className="text-ink-secondary leading-relaxed">
                {currentTip}
              </p>
            </div>
            
            <div className="p-6 pt-0">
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