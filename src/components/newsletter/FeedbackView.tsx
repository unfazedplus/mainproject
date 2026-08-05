import { useState } from 'react';
import { Header } from './Header';
import { Star, Send, ArrowLeft } from 'lucide-react';
import ThemeWrapper from '../ThemeWrapper';
import { supabase } from '../../utils/supabase';
import type { AccountSettings } from '../../types/newsletter';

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
      alert('Please select a rating');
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
      alert('Failed to submit feedback. Please try again.');
      return;
    }

    setSubmitted(true);

    setTimeout(() => {
      setCurrentView('home');
    }, 2000);
  };

  if (submitted) {
    return (
      <ThemeWrapper>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">✨</div>
            <h2 className="text-2xl font-bold text-ink mb-2">Thank You!</h2>
            <p className="text-ink-secondary">Your feedback has been submitted successfully.</p>
          </div>
        </div>
      </ThemeWrapper>
    );
  }

  return (
    <ThemeWrapper>
      <Header
        showProfile={false}
        setShowProfile={() => {}}
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
        searchQuery=""
        setSearchQuery={() => {}}
        showSearch={false}
      />

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <button
            className="mb-4 p-2 sm:p-2.5 rounded-xl bg-surface-secondary hover:bg-orange-100 dark:hover:bg-orange-900/30 text-ink-secondary hover:text-orange-500 transition-all duration-200 shadow-custom" aria-label="Back to Home"
            onClick={() => setCurrentView('home')}
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <h1 className="text-3xl font-bold text-ink mb-2">Share Your Thoughts</h1>
          <p className="text-ink-secondary">We value your feedback to improve our services</p>
        </div>

        <div className="bg-surface border border-line rounded-xl p-8 shadow-custom">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-line rounded-xl bg-surface-secondary text-ink focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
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
                  className="w-full px-4 py-3 border border-line rounded-xl bg-surface-secondary text-ink focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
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
                    <Star className="w-8 h-8" fill={star <= formData.rating ? 'currentColor' : 'none'} />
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
                className="w-full px-4 py-3 border border-line rounded-xl bg-surface-secondary text-ink focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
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
                className="w-full px-4 py-3 border border-line rounded-xl bg-surface-secondary text-ink focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                rows={4}
                placeholder="Please share your thoughts, suggestions, or issues..."
                value={formData.comment}
                onChange={(e) => setFormData({...formData, comment: e.target.value})}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 gradient-orange-purple hover:opacity-90 text-white rounded-xl font-medium transition-all duration-200 shadow-custom transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>
        </div>
      </div>
    </ThemeWrapper>
  );
}

export default FeedbackView;
