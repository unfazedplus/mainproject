import { useState } from 'react';
import { Send, Star } from 'lucide-react';
import type { AccountSettings, ViewType } from '../../types/newsletter';
import { ThemeToggle } from '../ThemeToggle';
import { Logo } from '../Logo';
import ThemeWrapper from '../ThemeWrapper';

interface SurveyViewProps {
  setCurrentView: (view: ViewType) => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

interface SurveyData {
  jobSatisfaction: number;
  workLifeBalance: number;
  teamCollaboration: number;
  managementSupport: number;
  careerDevelopment: number;
  workEnvironment: number;
  feedback: string;
  improvements: string;
  recommend: number;
}

export function SurveyView({ setCurrentView, accountSettings, setAccountSettings }: SurveyViewProps) {
  const [surveyData, setSurveyData] = useState<SurveyData>({
    jobSatisfaction: 0,
    workLifeBalance: 0,
    teamCollaboration: 0,
    managementSupport: 0,
    careerDevelopment: 0,
    workEnvironment: 0,
    feedback: '',
    improvements: '',
    recommend: 0
  });

  const [submitted, setSubmitted] = useState(false);

  const handleRatingChange = (field: keyof SurveyData, rating: number) => {
    setSurveyData({ ...surveyData, [field]: rating });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { supabase } = await import('../../utils/supabase');

      const { error } = await supabase.functions.invoke('clever-api', {
        body: surveyData,
      });

      if (error) {
        console.error('Failed to send survey email:', error);
      }
    } catch (error) {
      console.error('Error submitting survey:', error);
    }

    setSubmitted(true);

    setTimeout(() => {
      setCurrentView('home');
    }, 2000);
  };

  const StarRating = ({ rating, onRatingChange, label }: { rating: number; onRatingChange: (rating: number) => void; label: string }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-ink">{label}</label>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`p-1 transition-colors ${
              star <= rating ? 'text-yellow-400' : 'text-ink-muted'
            }`}
            onClick={() => onRatingChange(star)}
          >
            <Star className="w-6 h-6" fill={star <= rating ? 'currentColor' : 'none'} />
          </button>
        ))}
        {rating > 0 && (
          <span className="ml-2 text-sm text-ink-secondary">
            {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1]}
          </span>
        )}
      </div>
    </div>
  );

  if (submitted) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">✨</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Thank You!</h2>
          <p className="text-gray-600 dark:text-gray-400">Your survey has been submitted successfully.</p>
        </div>
      </div>
    );
  }

  return (
    <ThemeWrapper>
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button onClick={() => setCurrentView('home')} className="flex items-center">
                <Logo className="w-14 h-14" />
              </button>
              <div className="hidden sm:block w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
              <span className="hidden sm:block text-lg font-semibold text-ink">Employee Survey</span>
            </div>
            <div className="flex items-center space-x-3">
              <ThemeToggle 
                accountSettings={accountSettings} 
                setAccountSettings={setAccountSettings}
              />
              <button 
                onClick={() => setCurrentView('home')} 
                className="px-2 sm:px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg sm:rounded-xl text-xs sm:text-sm transition-colors shadow-custom"
              >
                <span className="hidden xs:inline">Back to </span>Home
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Employee Satisfaction Survey</h1>
          <p className="text-gray-600 dark:text-gray-400">Help us improve your workplace experience by sharing your feedback.</p>
        </div>

        <div className="bg-surface-secondary border border-line rounded-xl p-8 shadow-custom">
          <form onSubmit={handleSubmit} className="space-y-8">
          {/* Rating Questions */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-ink">Rate Your Experience</h3>
            
            <StarRating 
              label="Job Satisfaction"
              rating={surveyData.jobSatisfaction} 
              onRatingChange={(rating) => handleRatingChange('jobSatisfaction', rating)} 
            />

            <StarRating 
              label="Work-Life Balance"
              rating={surveyData.workLifeBalance} 
              onRatingChange={(rating) => handleRatingChange('workLifeBalance', rating)} 
            />

            <StarRating 
              label="Team Collaboration"
              rating={surveyData.teamCollaboration} 
              onRatingChange={(rating) => handleRatingChange('teamCollaboration', rating)} 
            />

            <StarRating 
              label="Management Support"
              rating={surveyData.managementSupport} 
              onRatingChange={(rating) => handleRatingChange('managementSupport', rating)} 
            />

            <StarRating 
              label="Career Development Opportunities"
              rating={surveyData.careerDevelopment} 
              onRatingChange={(rating) => handleRatingChange('careerDevelopment', rating)} 
            />

            <StarRating 
              label="Work Environment"
              rating={surveyData.workEnvironment} 
              onRatingChange={(rating) => handleRatingChange('workEnvironment', rating)} 
            />
          </div>

          {/* Text Questions */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-ink">Additional Feedback</h3>
            
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                What do you enjoy most about working here?
              </label>
              <textarea
                value={surveyData.feedback}
                onChange={(e) => setSurveyData({ ...surveyData, feedback: e.target.value })}
                className="w-full px-4 py-3 border border-line rounded-xl bg-surface-secondary text-ink focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200"
                placeholder="Share your thoughts..."
                rows={4}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                What areas could we improve?
              </label>
              <textarea
                value={surveyData.improvements}
                onChange={(e) => setSurveyData({ ...surveyData, improvements: e.target.value })}
                className="w-full px-4 py-3 border border-line rounded-xl bg-surface-secondary text-ink focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200"
                placeholder="Your suggestions..."
                rows={4}
              />
            </div>

            <StarRating 
              label="How likely are you to recommend this company as a great place to work?"
              rating={surveyData.recommend} 
              onRatingChange={(rating) => handleRatingChange('recommend', rating)} 
            />
          </div>

          <div className="pt-6 border-t border-line">
            <button 
              type="submit" 
              className="w-full flex items-center justify-center gap-2 px-6 py-3 gradient-orange-purple hover:opacity-90 text-white rounded-xl font-medium transition-all duration-200 shadow-custom transform hover:scale-105"
            >
              <Send className="w-4 h-4" />
              Submit Survey
            </button>
            <p className="text-center text-sm text-ink-muted mt-3">
              Your responses are confidential and help us improve our workplace.
            </p>
          </div>
          </form>
        </div>
      </div>
    </ThemeWrapper>
  );
}