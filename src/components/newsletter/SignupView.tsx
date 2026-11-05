import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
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
  isSubmitting: boolean;
}

export function SignupView({
  signupData,
  setSignupData,
  handleSignup,
  isSubmitting,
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
      <div className="auth-background flex min-h-screen flex-col">
        <div className="relative flex flex-1 items-start justify-center px-3 pb-6 pt-16 sm:px-6 sm:pb-10 sm:pt-20">
        
        {/* Back button */}
        <button 
          onClick={() => navigate('/landing')} 
          className="icon-button absolute left-4 top-4 z-20 sm:left-6 sm:top-6" aria-label="Back"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        
        {/* Signup card */}
        <div className="relative z-10 w-full max-w-md">
          <div className="app-card p-4 sm:p-8">
            <div className="text-center mb-4 sm:mb-6">
              <div className="mb-3 sm:mb-4 flex justify-center">
                <Logo width={88} height={26} />
              </div>
              <h1 className="mb-2 text-xl font-bold text-ink sm:text-3xl">Create Account</h1>
              <p className="text-sm text-ink-secondary sm:text-base">Join our newsletter community</p>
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
                className="app-input px-4 py-3"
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
                className="app-input px-4 py-3"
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
                className="app-input px-4 py-3"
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
                  className="app-input px-4 py-3 pr-12"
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
                  className="app-input px-4 py-3 pr-12"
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

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full px-4 py-3 disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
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
