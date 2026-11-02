import { useState } from 'react';
import { X, RefreshCw, Calendar, Users, Clock } from 'lucide-react';

interface TechTalk {
  title: string;
  description: string;
  category: string;
  duration: string;
  audience: string;
  image: string;
}

const durations = ["30 minutes", "45 minutes", "1 hour", "1.5 hours"];
const audiences = ["Beginners", "Intermediate", "Advanced", "All Levels"];

export function TechTalkGenerator({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [techTalk, setTechTalk] = useState<TechTalk | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateTechTalk = async () => {
    setIsLoading(true);
    
    try {
      // Fetch tech talk content from JSONPlaceholder and enhance it
      const contentResponse = await fetch('https://jsonplaceholder.typicode.com/posts/' + Math.floor(Math.random() * 100 + 1));
      const contentData = await contentResponse.json();
      
      // Fetch tech image from Picsum with tech-related seed
      const techSeeds = ['tech', 'code', 'computer', 'programming', 'software', 'data', 'ai', 'web'];
      const randomSeed = techSeeds[Math.floor(Math.random() * techSeeds.length)];
      const imageUrl = `https://picsum.photos/seed/${randomSeed}${Date.now()}/400/250`;
      
      // Transform the content into tech talk format
      const techCategories = ['AI/ML', 'Web Development', 'Cloud Computing', 'Data Science', 'Mobile Development', 'Blockchain'];
      const randomCategory = techCategories[Math.floor(Math.random() * techCategories.length)];
      const randomDuration = durations[Math.floor(Math.random() * durations.length)];
      const randomAudience = audiences[Math.floor(Math.random() * audiences.length)];
      
      // Create tech-focused title and description
      const techTitle = `${randomCategory}: ${contentData.title.split(' ').slice(0, 4).join(' ').replace(/^\w/, (c: string) => c.toUpperCase())}`;
      const techDescription = `${contentData.body.substring(0, 120)}... This session will cover practical implementations and real-world applications.`;

      const newTechTalk: TechTalk = {
        title: techTitle,
        description: techDescription,
        category: randomCategory,
        duration: randomDuration,
        audience: randomAudience,
        image: imageUrl
      };

      setTechTalk(newTechTalk);
    } catch {
      // Fallback with Lorem Picsum image
      const fallbackCategories = ['AI/ML', 'Web Development', 'Cloud Computing'];
      const fallbackCategory = fallbackCategories[Math.floor(Math.random() * fallbackCategories.length)];
      
      const newTechTalk: TechTalk = {
        title: `${fallbackCategory}: Modern Development Practices`,
        description: 'Explore cutting-edge technologies and methodologies in this comprehensive tech talk session.',
        category: fallbackCategory,
        duration: durations[Math.floor(Math.random() * durations.length)],
        audience: audiences[Math.floor(Math.random() * audiences.length)],
        image: `https://picsum.photos/seed/tech${Date.now()}/400/250`
      };
      setTechTalk(newTechTalk);
    }
    
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-4" onClick={onClose}>
      <div className="app-card max-h-[92vh] w-full max-w-xl overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-line p-4 sm:p-5">
          <h2 className="text-base font-semibold text-ink sm:text-lg">💻 Tech Talk Ideas</h2>
          <button type="button" className="icon-button h-9 min-h-9 w-9" onClick={onClose} aria-label="Close tech talk generator">
            <X size={18} />
          </button>
        </div>

        <div className="p-4 sm:p-5">
          {!techTalk ? (
            <div className="py-4 text-center sm:py-6">
              <div className="text-4xl">💡</div>
              <h3 className="mt-3 text-lg font-semibold text-ink">Generate your next tech talk</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-secondary">Click below to get a random idea with the details needed to organize a useful session.</p>
              <button 
                className="btn-primary mt-5 px-5 text-sm"
                onClick={generateTechTalk}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="spinning" size={16} />
                    Generating...
                  </>
                ) : (
                  'Generate Tech Talk Idea'
                )}
              </button>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-line bg-surface-secondary">
              <div className="relative h-40 sm:h-56">
                <img 
                  src={techTalk.image} 
                  alt={techTalk.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://picsum.photos/seed/fallback${Date.now()}/400/250`;
                  }}
                />
                <div className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">{techTalk.category}</div>
              </div>
              
              <div className="p-4 sm:p-5">
                <h3 className="text-lg font-semibold text-ink sm:text-xl">{techTalk.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">{techTalk.description}</p>
                
                <div className="mt-4 grid gap-2 text-xs text-ink-secondary sm:grid-cols-3">
                  <div className="flex items-center gap-2 rounded-lg border border-line bg-surface p-2.5">
                    <Clock size={16} />
                    <span>{techTalk.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-line bg-surface p-2.5">
                    <Users size={16} />
                    <span>{techTalk.audience}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-line bg-surface p-2.5">
                    <Calendar size={16} />
                    <span>Schedule Now</span>
                  </div>
                </div>
                
                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <button 
                    className="btn-secondary flex-1 px-4 text-sm"
                    onClick={generateTechTalk}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw className="spinning" size={16} />
                        Generating...
                      </>
                    ) : (
                      'Generate Another'
                    )}
                  </button>
                  <button className="btn-primary flex-1 px-4 text-sm">
                    Schedule Talk
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
