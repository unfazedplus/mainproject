import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { Logo } from '../Logo';
import { Footer } from '../Footer';
import ThemeWrapper from '../ThemeWrapper';
import { ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react';
import { setRememberMe } from '../../utils/supabase';
import { useToast } from '../../hooks/useToast';

interface LoginData {
  email: string;
  password: string;
}

interface LoginViewProps {
  loginData: LoginData;
  setLoginData: (data: LoginData) => void;
  handleLogin: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  setCurrentView: (view: string) => void;
}

export function LoginView({
  loginData,
  setLoginData,
  handleLogin,
  isSubmitting,
}: LoginViewProps) {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMeChecked] = useState(true);
  
  return (
    <ThemeWrapper>
      <div className="auth-background flex min-h-screen flex-col">
        <div className="relative flex flex-1 items-center justify-center px-3 py-7 sm:px-6 sm:py-12">
        
        {/* Back button */}
        <button 
          onClick={() => navigate('/landing')} 
          className="icon-button absolute left-4 top-4 z-20 sm:left-6 sm:top-6" aria-label="Back"
        >
         <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        
        {/* Login card */}
        <div className="relative z-10 w-full max-w-md">
          <div className="app-card p-4 sm:p-8">
            {/* Header */}
            <div className="text-center mb-5 sm:mb-8">
              <div className="mb-4 sm:mb-6 flex justify-center">
                <Logo width={88} height={26} />
              </div>
              <h1 className="mb-2 text-xl font-bold text-ink sm:text-3xl">Welcome Back</h1>
              <p className="text-sm text-ink-secondary sm:text-base">Sign in to access your newsletter</p>
            </div>
             
          {/* Login form */}
          <form onSubmit={(e) => { setRememberMe(rememberMe); handleLogin(e); }} className="space-y-4 sm:space-y-6">
              {/* Email field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-ink mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className="app-input px-4 py-3"
                  placeholder="your.email@company.com"
                  required
                />
              </div>

              {/* Password field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-ink mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    className="app-input px-4 py-3 pr-12"
                    placeholder="Enter your password"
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

              {/* Remember me and forgot password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMeChecked(e.target.checked)}
                    className="w-4 h-4 text-orange-500 bg-surface-secondary border-line rounded focus:ring-orange-500 focus:ring-2"
                  />
                  <span className="ml-2 text-sm text-ink-secondary">Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={async () => {
                    if (!loginData.email) {
                      showToast('Enter your email address first, then select Forgot password.', 'warning');
                      return;
                    }
                    const { supabase } = await import('../../utils/supabase');
                    const { error } = await supabase.auth.resetPasswordForEmail(loginData.email, {
                      redirectTo: window.location.origin + '/reset-password',
                    });
                    if (error) {
                      showToast(`Failed to send the reset email: ${error.message}`, 'error');
                    } else {
                      showToast('Password reset email sent. Check your inbox.', 'success');
                    }
                  }}
                  className="text-sm text-orange-500 hover:text-orange-600 transition-colors duration-200"
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit button */}
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-primary w-full px-4 py-3 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Signing In...' : 'Sign In'}
              </button>

              {/* Sign up option */}
              <div className="text-center">
                <span className="text-ink-secondary">Don't have an account? </span>
                <button 
                  type="button"
                  onClick={() => navigate('/signup')}
                  className="text-orange-500 hover:text-orange-600 font-medium transition-colors duration-200"
                >
                  Sign up
                </button>
              </div>
          </form>
          </div>
        </div>
        </div>
        <Footer />
      </div>
    </ThemeWrapper>
  );
}

export default LoginView;
