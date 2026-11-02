import { useState } from 'react';
import { Star, Send } from 'lucide-react';
import ThemeWrapper from '../ThemeWrapper';
import { supabase } from '../../utils/supabase';
import type { AccountSettings } from '../../types/newsletter';
import { ViewHeader } from './ViewHeader';
import { useToast } from '../../hooks/useToast';

interface FeedbackData {
  name: string;
  email: string;
  rating: number;
  comment: string;
  category: 'general' | 'bug' | 'feature' | 'support';
}

interface FeedbackViewProps {
  setCurrentView: (view: string) => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

export function FeedbackView({
  setCurrentView,
  accountSettings,
  setAccountSettings
}: FeedbackViewProps) {
  const { showToast } = useToast();
  const [formData, setFormData] = useState<FeedbackData>({
    name: '',
    email: '',
    rating: 0,
    comment: '',
    category: 'general'
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.rating === 0) {
      showToast('Please select a rating before submitting.', 'warning');
      return;
    }

    setSubmitting(true);

    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase
      .from('feedback')
      .insert({
        user_id: user?.id,
        name: formData.name,
        email: formData.email,
        rating: formData.rating,
        comment: formData.comment,
        category: formData.category,
      });

    setSubmitting(false);

    if (error) {
      console.error('Failed to submit feedback:', error);
      showToast('Failed to submit feedback. Please try again.', 'error');
      return;
    }

    showToast('Thank you. Your feedback was submitted.', 'success');
    setSubmitted(true);

    setTimeout(() => {
      setCurrentView('home');
    }, 2000);
  };

  if (submitted) {
    return (
      <ThemeWrapper>
        <div className="min-h-screen flex items-center justify-center">
          <div className="px-4 text-center">
            <div className="mb-3 text-5xl sm:mb-4 sm:text-6xl">✨</div>
            <h2 className="mb-2 text-xl font-bold text-ink sm:text-2xl">Thank You!</h2>
            <p className="text-ink-secondary">Your feedback has been submitted successfully.</p>
          </div>
        </div>
      </ThemeWrapper>
    );
  }

  return (
    <ThemeWrapper>
      <ViewHeader
        title="Feedback"
        onBack={() => setCurrentView('home')}
        backLabel="Home"
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
      />

      <main className="app-container-narrow app-page">
        <div className="mb-5 sm:mb-7">
          <h1 className="page-title">Share your thoughts</h1>
          <p className="page-description">Your feedback helps improve the newsletter experience for everyone.</p>
        </div>

        <div className="app-card p-4 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  className="app-input px-4 py-3"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  className="app-input px-4 py-3"
                  placeholder="your.email@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-3">
                How would you rate our platform? *
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`p-1 transition-colors ${
                      star <= formData.rating ? 'text-yellow-400' : 'text-ink-muted'
                    }`}
                    onClick={() => setFormData({...formData, rating: star})}
                  >
                    <Star className="h-7 w-7 sm:h-8 sm:w-8" fill={star <= formData.rating ? 'currentColor' : 'none'} />
                  </button>
                ))}
                {formData.rating > 0 && (
                  <span className="ml-3 text-sm font-medium text-ink-secondary">
                    {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][formData.rating - 1]}
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Category *
              </label>
              <select
                className="app-input px-4 py-3"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value as FeedbackData['category']})}
                required
              >
                <option value="general">General Feedback</option>
                <option value="bug">Bug Report</option>
                <option value="feature">Feature Request</option>
                <option value="support">Support Question</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Tell us more about your experience
              </label>
              <textarea
                className="app-input px-4 py-3"
                rows={4}
                placeholder="Please share your thoughts, suggestions, or issues..."
                value={formData.comment}
                onChange={(e) => setFormData({...formData, comment: e.target.value})}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full px-6 py-3 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>
        </div>
      </main>
    </ThemeWrapper>
  );
}

export default FeedbackView;
