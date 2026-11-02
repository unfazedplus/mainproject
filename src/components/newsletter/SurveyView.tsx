import { useState } from 'react';
import { Send, Star } from 'lucide-react';
import type { AccountSettings, ViewType } from '../../types/newsletter';
import ThemeWrapper from '../ThemeWrapper';
import { ViewHeader } from './ViewHeader';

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
        <div className="px-4 text-center">
          <div className="mb-3 text-5xl sm:mb-4 sm:text-6xl">✨</div>
          <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">Thank You!</h2>
          <p className="text-gray-600 dark:text-gray-400">Your survey has been submitted successfully.</p>
        </div>
      </div>
    );
  }

  return (
    <ThemeWrapper>
      <ViewHeader
        title="Employee Survey"
        onBack={() => setCurrentView('home')}
        backLabel="Home"
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
      />

      <main className="app-container-narrow app-page">
        <div className="mb-5 sm:mb-7">
          <h1 className="page-title">Employee satisfaction survey</h1>
          <p className="page-description">Help improve the workplace by sharing clear, confidential feedback.</p>
        </div>

        <div className="app-card p-4 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          {/* Rating Questions */}
          <div className="space-y-5 sm:space-y-6">
            <h3 className="text-lg font-semibold text-ink sm:text-xl">Rate Your Experience</h3>
            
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
          <div className="space-y-5 sm:space-y-6">
            <h3 className="text-lg font-semibold text-ink sm:text-xl">Additional Feedback</h3>
            
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                What do you enjoy most about working here?
              </label>
              <textarea
                value={surveyData.feedback}
                onChange={(e) => setSurveyData({ ...surveyData, feedback: e.target.value })}
                className="app-input px-4 py-3"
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
                className="app-input px-4 py-3"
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
              className="btn-primary w-full px-6 py-3"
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
      </main>
    </ThemeWrapper>
  );
}
