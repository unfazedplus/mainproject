import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { Logo } from '../Logo';
import { Footer } from '../Footer';
import ThemeWrapper from '../ThemeWrapper';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { setRememberMe } from '../../utils/supabase';

interface LoginData {
  email: string;
  password: string;
}

interface LoginViewProps {
  loginData: LoginData;
  setLoginData: (data: LoginData) => void;
  handleLogin: (e: React.FormEvent) => void;
  setCurrentView: (view: string) => void;
}

export function LoginView({
  loginData,
  setLoginData,
  handleLogin,
}: LoginViewProps) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMeChecked] = useState(true);
  
  return (
    <ThemeWrapper>
      <div className="min-h-screen bg-surface flex flex-col">
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-bounce-gentle"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-bounce-gentle" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-orange-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-bounce-gentle" style={{animationDelay: '4s'}}></div>
        </div>
        
        {/* Back button */}
        <button 
          onClick={() => navigate('/landing')} 
          className="absolute top-6 left-6 z-10 p-2 sm:p-2.5 rounded-xl bg-surface-secondary hover:bg-orange-100 dark:hover:bg-orange-900/30 text-ink-secondary hover:text-orange-500 transition-all duration-200 shadow-custom" aria-label="Back"
        >
         <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        
        {/* Login card */}
        <div className="relative z-10 w-full max-w-md">
          <div className="bg-surface/95 backdrop-blur-xl rounded-2xl shadow-custom border border-line p-5 sm:p-8 animate-fade-in">
            {/* Header */}
            <div className="text-center mb-5 sm:mb-8">
              <div className="mb-4 sm:mb-6 flex justify-center">
                <Logo width={100} height={29} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-ink mb-2">Welcome Back</h1>
              <p className="text-ink-secondary">Sign in to access your newsletter</p>
            </div>
             
          {/* Login form */}
          <form onSubmit={(e) => { setRememberMe(rememberMe); handleLogin(e); }} className="space-y-6">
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
                  className="w-full px-4 py-3 bg-surface-secondary border border-line rounded-xl text-ink placeholder-text-ink-muted focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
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
                    className="w-full px-4 py-3 pr-12 bg-surface-secondary border border-line rounded-xl text-ink placeholder-text-ink-muted focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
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
                      alert('Please enter your email address first, then tap Forgot password.');
                      return;
                    }
                    const { supabase } = await import('../../utils/supabase');
                    const { error } = await supabase.auth.resetPasswordForEmail(loginData.email, {
                      redirectTo: window.location.origin + '/reset-password',
                    });
                    if (error) {
                      alert('Failed to send reset email: ' + error.message);
                    } else {
                      alert('Password reset email sent! Check your inbox.');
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
                className="w-full gradient-orange-purple hover:opacity-90 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-custom hover:shadow-lg"
              >
                Sign In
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