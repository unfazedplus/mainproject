import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables');
  console.log('VITE_SUPABASE_URL:', supabaseUrl);
  console.log('VITE_SUPABASE_ANON_KEY:', supabaseAnonKey ? 'Present' : 'Missing');
}

const REMEMBER_ME_KEY = 'rememberMe';

export function setRememberMe(remember: boolean) {
  localStorage.setItem(REMEMBER_ME_KEY, remember ? 'true' : 'false');
}

function getActiveStorage(): Storage {
  const remembered = localStorage.getItem(REMEMBER_ME_KEY);
  return remembered === 'false' ? sessionStorage : localStorage;
}

const customStorage = {
  getItem: (key: string) => {
    return getActiveStorage().getItem(key);
  },
  setItem: (key: string, value: string) => {
    getActiveStorage().setItem(key, value);
  },
  removeItem: (key: string) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  },
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: customStorage,
  },
});

// Database types
export interface Newsletter {
  id: string
  title: string
  content: string
  author_id: string
  created_at: string
  updated_at: string
  published: boolean
}

export interface Profile {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  created_at: string
}
