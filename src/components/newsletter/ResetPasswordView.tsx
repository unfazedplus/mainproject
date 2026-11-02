import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { Logo } from '../Logo';
import ThemeWrapper from '../ThemeWrapper';
import { supabase } from '../../utils/supabase';

export function ResetPasswordView() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSessionReady(!!session);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);

    const { error: updateError } = await supabase.auth.updateUser({ password });

    setSubmitting(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  if (success) {
    return (
      <ThemeWrapper>
        <div className="auth-background flex min-h-screen items-center justify-center px-4">
          <div className="app-card max-w-md p-4 text-center sm:p-8">
            <div className="mb-3 text-5xl sm:mb-4 sm:text-6xl">✅</div>
            <h2 className="mb-2 text-xl font-bold text-ink sm:text-2xl">Password Updated!</h2>
            <p className="text-ink-secondary">Redirecting you to login...</p>
          </div>
        </div>
      </ThemeWrapper>
    );
  }
  return (
    <ThemeWrapper>
      <div className="auth-background flex min-h-screen flex-col items-center justify-center px-3 py-7 sm:px-4 sm:py-12">
        <div className="w-full max-w-md">
          <div className="app-card p-4 sm:p-8">
            <div className="text-center mb-5 sm:mb-8">
              <div className="mb-4 flex justify-center">
                <Logo width={88} height={26} />
              </div>
              <h1 className="mb-2 text-xl font-bold text-ink sm:text-3xl">Set New Password</h1>
              <p className="text-sm text-ink-secondary sm:text-base">Choose a new password for your account</p>
            </div>

            {!sessionReady && (
              <p className="text-red-500 text-sm text-center mb-4">
                This reset link may be invalid or expired. Please request a new one from the login page.
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="app-input px-4 py-3 pr-12"
                    placeholder="Enter new password"
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-ink-muted hover:text-ink-secondary transition-colors duration-200"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Confirm New Password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="app-input px-4 py-3"
                  placeholder="Confirm new password"
                  required
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full px-4 py-3 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </ThemeWrapper>
  );
}

export default ResetPasswordView;
