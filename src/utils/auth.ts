import { supabase } from './supabase';

interface User {
  id: string;
  name: string;
  email: string;
  department: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  department: string;
}

interface ProfileData {
  full_name?: string | null;
  department?: string | null;
  location?: string | null;
  avatar_url?: string | null;
  created_at?: string | null;
}

interface AuthResult {
  success: boolean;
  message: string;
  user?: User;
  profileData?: ProfileData | null;
}

function clearLegacyAuthData(): void {
  localStorage.removeItem('users');
  localStorage.removeItem('currentUser');
}

export const auth = {
  signup: async (data: SignupData): Promise<AuthResult> => {
    try {
      clearLegacyAuthData();

      if (data.password !== data.confirmPassword) {
        return { success: false, message: 'Passwords do not match' };
      }

      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.name,
            department: data.department
          }
        }
      });

      if (error) {
        return { success: false, message: error.message };
      }

      if (authData.user) {
        const user: User = {
          id: authData.user.id,
          name: data.name,
          email: data.email,
          department: data.department
        };

        return { 
          success: true, 
          message: authData.session ? 'Account created successfully!' : 'Account created! Please check your email for verification.', 
          user 
        };
      }

      return { success: false, message: 'Account creation failed' };
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, message: 'Connection error. Please try again.' };
    }
  },

  login: async (data: LoginData): Promise<AuthResult> => {
    try {
      clearLegacyAuthData();

      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password
      });

      if (error) {
        return { success: false, message: error.message };
      }

      if (authData.user) {
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authData.user.id)
          .single();

        if (profileError) {
          console.error('Profile load error:', profileError);
        }

        const user: User = {
          id: authData.user.id,
          name: profileData?.full_name || authData.user.user_metadata?.full_name || authData.user.email || '',
          email: authData.user.email || '',
          department: profileData?.department || authData.user.user_metadata?.department || 'Product Team'
        };

        return { success: true, message: 'Login successful', user, profileData };
      }

      return { success: false, message: 'Login failed - no user returned' };
    } catch (error) {
      console.error('Network/connection error:', error);
      return { success: false, message: 'Connection error. Please try again.' };
    }
  },

  logout: async (): Promise<void> => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Supabase logout error:', error);
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearLegacyAuthData();
    }
  },

  getCurrentUser: async (): Promise<User | null> => {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) return null;

      return {
        id: user.id,
        name: user.user_metadata?.full_name || user.email || '',
        email: user.email || '',
        department: user.user_metadata?.department || 'Product Team'
      };
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  },

  isAuthenticated: async (): Promise<boolean> => {
    try {
      clearLegacyAuthData();
      const { data: { session } } = await supabase.auth.getSession();
      return !!session?.user;
    } catch (error) {
      console.error('Auth check error:', error);
      return false;
    }
  }
};
