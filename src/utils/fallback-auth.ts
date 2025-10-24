// Fallback authentication system using localStorage
interface User {
  id: string;
  name: string;
  email: string;
  department: string;
}

interface UserProfile {
  name: string;
  email: string;
  location: string;
  profilePicture: string;
  department: string;
  joinedDate: string;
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

export const fallbackAuth = {
  signup: (data: SignupData): { success: boolean; message: string; user?: User } => {
    if (data.password !== data.confirmPassword) {
      return { success: false, message: 'Passwords do not match' };
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find((u: User) => u.email === data.email)) {
      return { success: false, message: 'Email already exists' };
    }

    const user: User = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      department: data.department
    };

    users.push({ ...user, password: data.password });
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    return { success: true, message: 'Account created successfully', user };
  },

  login: (data: LoginData): { success: boolean; message: string; user?: User } => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === data.email && u.password === data.password);
    
    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }

    const { password, ...userWithoutPassword } = user;
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
    
    return { success: true, message: 'Login successful', user: userWithoutPassword };
  },

  logout: () => {
    localStorage.removeItem('currentUser');
  },

  getCurrentUser: (): User | null => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('currentUser');
  },

  updateProfile: (profile: UserProfile): void => {
    const profiles = JSON.parse(localStorage.getItem('userProfiles') || '{}');
    const currentUser = fallbackAuth.getCurrentUser();
    console.log('💾 Saving profile for user:', currentUser?.id);
    console.log('📸 Profile picture:', profile.profilePicture ? 'Present' : 'Missing');
    if (currentUser) {
      profiles[currentUser.id] = profile;
      localStorage.setItem('userProfiles', JSON.stringify(profiles));
      console.log('✅ Profile saved to localStorage');
    }
  },

  getProfile: (userId: string): UserProfile | null => {
    const profiles = JSON.parse(localStorage.getItem('userProfiles') || '{}');
    const profile = profiles[userId] || null;
    console.log('🔍 Loading profile for user:', userId);
    console.log('📋 Found profile:', profile ? 'Yes' : 'No');
    if (profile) {
      console.log('📸 Profile picture:', profile.profilePicture ? 'Present' : 'Missing');
    }
    return profile;
  }
};