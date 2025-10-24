import { supabase } from './supabase';
import { fallbackAuth } from './fallback-auth';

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

// Check if Supabase is available
const isSupabaseAvailable = async (): Promise<boolean> => {
  try {
    const { error } = await supabase.from('profiles').select('count').limit(1);
    return !error;
  } catch {
    return false;
  }
};

export const auth = {
  signup: async (data: SignupData): Promise<{ success: boolean; message: string; user?: User }> => {
    const useSupabase = await isSupabaseAvailable();
    
    if (!useSupabase) {
      console.log('Using fallback authentication');
      return fallbackAuth.signup(data);
    }

    try {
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
        console.log('Supabase signup failed, using fallback:', error.message);
        const fallbackResult = fallbackAuth.signup(data);
        return fallbackResult;
      }

      if (authData.user) {
        // Also store in fallback for redundancy
        fallbackAuth.signup(data);
        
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

      return fallbackAuth.signup(data);
    } catch (error) {
      console.error('Signup error, using fallback:', error);
      return fallbackAuth.signup(data);
    }
  },

  login: async (data: LoginData): Promise<{ success: boolean; message: string; user?: User; profileData?: any }> => {
    console.log('🔐 Attempting login for:', data.email);
    
    try {
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password
      });

      if (error) {
        console.error('❌ Supabase login error:', error);
        console.log('Trying fallback authentication...');
        
        const fallbackResult = fallbackAuth.login(data);
        if (fallbackResult.success) {
          console.log('✅ Fallback login successful - profile pictures not supported in fallback mode');
          return fallbackResult;
        }
        
        return { success: false, message: 'Invalid email or password' };
      }

      if (authData.user) {
        console.log('✅ Supabase login successful for user:', authData.user.id);
        
        // Load profile data from Supabase
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authData.user.id)
          .single();
        
        console.log('📋 Profile data from Supabase:', profileData);
        console.log('🖼️ Avatar URL:', profileData?.avatar_url);
        
        if (profileError) {
          console.error('❌ Profile load error:', profileError);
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
      console.error('❌ Network/connection error:', error);
      return { success: false, message: 'Connection error. Please try again.' };
    }
  },

  logout: async (): Promise<void> => {
    try {
      const useSupabase = await isSupabaseAvailable();
      if (useSupabase) {
        await supabase.auth.signOut();
      }
      fallbackAuth.logout();
    } catch (error) {
      console.error('Logout error:', error);
      fallbackAuth.logout();
    }
  },

  getCurrentUser: async (): Promise<User | null> => {
    const useSupabase = await isSupabaseAvailable();
    
    if (!useSupabase) {
      return fallbackAuth.getCurrentUser();
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return fallbackAuth.getCurrentUser();
      }

      return {
        id: user.id,
        name: user.user_metadata?.full_name || user.email || '',
        email: user.email || '',
        department: user.user_metadata?.department || 'Product Team'
      };
    } catch (error) {
      console.error('Get current user error, using fallback:', error);
      return fallbackAuth.getCurrentUser();
    }
  },

  isAuthenticated: async (): Promise<boolean> => {
    const useSupabase = await isSupabaseAvailable();
    
    if (!useSupabase) {
      return fallbackAuth.isAuthenticated();
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      return !!user || fallbackAuth.isAuthenticated();
    } catch (error) {
      console.error('Auth check error, using fallback:', error);
      return fallbackAuth.isAuthenticated();
    }
  }
};