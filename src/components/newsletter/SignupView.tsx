import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Logo } from '../Logo';
import { Footer } from '../Footer';
import ThemeWrapper from '../ThemeWrapper';

interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  department: string;
}

interface SignupViewProps {
  signupData: SignupData;
  setSignupData: (data: SignupData) => void;
  handleSignup: (e: React.FormEvent) => void;
}

export function SignupView({
  signupData,
  setSignupData,
  handleSignup,
}: SignupViewProps) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const departments = [
    'Product Team',
    'Engineering',
    'Marketing',
    'Sales',
    'Customer Success',
    'HR',
    'Finance',
    'Operations'
  ];
  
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
        
        {/* Signup card */}
        <div className="relative z-10 w-full max-w-md">
          <div className="bg-surface/95 backdrop-blur-xl rounded-2xl shadow-custom border border-line p-5 sm:p-8 animate-fade-in">
            <div className="text-center mb-4 sm:mb-6">
              <div className="mb-3 sm:mb-4 flex justify-center">
                <Logo width={100} height={29} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-ink mb-2">Create Account</h1>
              <p className="text-ink-secondary">Join our newsletter community</p>
            </div>
             
        <form onSubmit={handleSignup} className="space-y-3 sm:space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-ink mb-2">Full Name</label>
              <input
                id="name"
                type="text"
                value={signupData.name}
                onChange={(e) =>
                  setSignupData({ ...signupData, name: e.target.value })
                }
                className="w-full px-4 py-3 bg-surface-secondary border border-line rounded-xl text-ink placeholder-text-ink-muted focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-ink mb-2">Email Address</label>
              <input
                id="email"
                type="email"
                value={signupData.email}
                onChange={(e) =>
                  setSignupData({ ...signupData, email: e.target.value })
                }
                className="w-full px-4 py-3 bg-surface-secondary border border-line rounded-xl text-ink placeholder-text-ink-muted focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                placeholder="your.email@good.com"
                required
              />
            </div>

            <div>
              <label htmlFor="department" className="block text-sm font-medium text-ink mb-2">Department</label>
              <select
                id="department"
                value={signupData.department}
                onChange={(e) =>
                  setSignupData({ ...signupData, department: e.target.value })
                }
                className="w-full px-4 py-3 bg-surface-secondary border border-line rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                required
              >
                <option value="">Select your department</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-ink mb-2">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={signupData.password}
                  onChange={(e) =>
                    setSignupData({ ...signupData, password: e.target.value })
                  }
                  className="w-full px-4 py-3 pr-12 bg-surface-secondary border border-line rounded-xl text-ink placeholder-text-ink-muted focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                  placeholder="Create a password"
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
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-ink mb-2">Confirm Password</label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={signupData.confirmPassword}
                  onChange={(e) =>
                    setSignupData({ ...signupData, confirmPassword: e.target.value })
                  }
                  className="w-full px-4 py-3 pr-12 bg-surface-secondary border border-line rounded-xl text-ink placeholder-text-ink-muted focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                  placeholder="Confirm your password"
                  required
                />
                <button 
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-ink-muted hover:text-ink-secondary transition-colors duration-200"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full gradient-orange-purple hover:opacity-90 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-custom hover:shadow-lg">
              Create Account
            </button>

            <div className="text-center">
              <span className="text-ink-secondary">Already have an account? </span>
              <button 
                type="button"
                onClick={() => navigate('/login')}
                className="text-orange-500 hover:text-orange-600 font-medium transition-colors duration-200"
              >
                Sign in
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

export default SignupView;