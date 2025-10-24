import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { Logo } from '../Logo';
import { Footer } from '../Footer';
import ThemeWrapper from '../ThemeWrapper';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';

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
  
  return (
    <ThemeWrapper>
      <div className="min-h-screen bg-primary flex flex-col">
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
          className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-primary/90 backdrop-blur-sm rounded-xl hover:bg-primary transition-all duration-200 text-secondary shadow-custom z-10"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        
        {/* Login card */}
        <div className="relative z-10 w-full max-w-md">
          <div className="bg-primary/95 backdrop-blur-xl rounded-2xl shadow-custom border border-custom p-8 animate-fade-in">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="mb-6 flex justify-center">
                <Logo width={100} height={29} />
              </div>
              <h1 className="text-3xl font-bold text-primary mb-2">Welcome Back</h1>
              <p className="text-secondary">Sign in to access your newsletter</p>
            </div>
             
          {/* Login form */}
          <form onSubmit={handleLogin} className="space-y-6">
              {/* Email field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary border border-custom rounded-xl text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-orange-primary focus:border-orange-primary transition-all duration-200"
                  placeholder="your.email@company.com"
                  required
                />
              </div>

              {/* Password field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-primary mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    className="w-full px-4 py-3 pr-12 bg-secondary border border-custom rounded-xl text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-orange-primary focus:border-orange-primary transition-all duration-200"
                    placeholder="Enter your password"
                    required
                  />
                  <button 
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted hover:text-secondary transition-colors duration-200"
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
                    className="w-4 h-4 text-orange-primary bg-secondary border-custom rounded focus:ring-orange-primary focus:ring-2"
                  />
                  <span className="ml-2 text-sm text-secondary">Remember me</span>
                </label>
                <a href="#" className="text-sm text-orange-primary hover:text-orange-600 transition-colors duration-200">
                  Forgot password?
                </a>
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
                <span className="text-secondary">Don't have an account? </span>
                <button 
                  type="button"
                  onClick={() => navigate('/signup')}
                  className="text-orange-primary hover:text-orange-600 font-medium transition-colors duration-200"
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