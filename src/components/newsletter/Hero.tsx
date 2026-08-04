import { ArrowRight, Users, TrendingUp, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';




export function Hero() {
  const navigate = useNavigate();
  return (
    <section className="min-h-screen bg-surface flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="text-center lg:text-left animate-fade-in">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 text-orange-500 text-sm font-medium mb-6">
            <span>✨ Stay Connected</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-6 leading-tight">
            Your Company's
            <span className="gradient-orange-purple bg-clip-text text-transparent"> Newsletter Hub</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-ink-secondary mb-8 max-w-2xl mx-auto lg:mx-0">
            Stay up-to-date with the latest company news, product updates, and team achievements. 
            Connect with colleagues and never miss important announcements.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
            <button 
              onClick={() => navigate('/login')} 
              className="bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold rounded-xl shadow-custom hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Get Started
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => navigate('/login')} 
              className="bg-surface border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-custom hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Sign In
            </button>
          </div>
          
          <div className="grid grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-6 h-6 text-orange-500 mr-2" />
                <span className="text-2xl sm:text-3xl font-bold text-ink">247</span>
              </div>
              <span className="text-sm text-ink-secondary">Active Members</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <MessageCircle className="w-6 h-6 text-violet-500 mr-2" />
                <span className="text-2xl sm:text-3xl font-bold text-ink">1.2K</span>
              </div>
              <span className="text-sm text-ink-secondary">Posts Shared</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 text-orange-500 mr-2" />
                <span className="text-2xl sm:text-3xl font-bold text-ink">94%</span>
              </div>
              <span className="text-sm text-ink-secondary">Engagement</span>
            </div>
          </div>
        </div>
        
        <div className="relative animate-slide-up">
          <div className="relative z-10 space-y-4">
            <div className="bg-surface border border-line p-6 rounded-xl shadow-custom transform rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 gradient-orange-purple rounded-full"></div>
                <div className="ml-3">
                  <div className="h-3 bg-surface-secondary rounded w-24 mb-1"></div>
                  <div className="h-2 bg-surface-tertiary rounded w-16"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-surface-tertiary rounded w-full"></div>
                <div className="h-3 bg-surface-tertiary rounded w-3/4"></div>
              </div>
            </div>
            
            <div className="bg-surface border border-line p-6 rounded-xl shadow-custom transform -rotate-1 hover:rotate-0 transition-transform duration-300 ml-8">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-violet-500 rounded-full"></div>
                <div className="ml-3">
                  <div className="h-3 bg-surface-secondary rounded w-20 mb-1"></div>
                  <div className="h-2 bg-surface-tertiary rounded w-14"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-surface-tertiary rounded w-full"></div>
                <div className="h-3 bg-surface-tertiary rounded w-2/3"></div>
              </div>
            </div>
          </div>
          
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center animate-bounce-gentle">
            <MessageCircle size={24} className="text-orange-500" />
          </div>
          <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center animate-bounce-gentle" style={{animationDelay: '1s'}}>
            <TrendingUp size={24} className="text-violet-500" />
          </div>
        </div>
      </div>
    </section>
  );
}