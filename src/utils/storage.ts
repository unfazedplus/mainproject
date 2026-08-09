import localforage from "localforage";

// Define storage keys
const STORAGE_KEYS = {
  likedPosts: "likedPosts",
  bookmarkedPosts: "bookmarkedPosts",
  loginData: "loginData",
  signupData: "signupData",
  userProfile: "userProfile",
  accountSettings: "accountSettings",
  searchQuery: "searchQuery",
  // Large items that should go to IndexedDB
  newsletters: "newsletters",
  newPost: "newPost",
};

// Create IndexedDB stores
const storage = localforage.createInstance({
  name: "newsletterApp",
  storeName: "appData",
});

/**
 * Safely store data in localStorage with fallback to IndexedDB
 * @param key - Storage key
 * @param value - Data to store
 * @returns Promise<void>
 */
export async function setStorageItem<T>(key: string, value: T): Promise<void> {
  try {
    // For large data and user data, use IndexedDB
    if (key === STORAGE_KEYS.newsletters || key === STORAGE_KEYS.newPost || 
        key.startsWith(STORAGE_KEYS.userProfile) || key === STORAGE_KEYS.signupData) {
      await storage.setItem(key, value);
      return;
    }

    // For smaller data, try localStorage first
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      if (error instanceof Error && error.name === "QuotaExceededError") {
        console.warn(`localStorage quota exceeded for ${key}, falling back to IndexedDB`);
        await storage.setItem(key, value);
      } else {
        throw error;
      }
    }
  } catch (error) {
    console.error(`Failed to store ${key}:`, error);
    throw error;
  }
}

/**
 * Retrieve data from localStorage or IndexedDB
 * @param key - Storage key
 * @param defaultValue - Default value if key doesn't exist
 * @returns Promise<T>
 */
export async function getStorageItem<T>(key: string, defaultValue: T): Promise<T> {
  try {
    // For large data and user data, use IndexedDB
    if (key === STORAGE_KEYS.newsletters || key === STORAGE_KEYS.newPost || 
        key.startsWith(STORAGE_KEYS.userProfile) || key === STORAGE_KEYS.signupData) {
      return (await storage.getItem<T>(key)) ?? defaultValue;
    }

    // For smaller data, try localStorage first
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn(`localStorage read failed for ${key}, trying IndexedDB:`, error);
      return (await storage.getItem<T>(key)) ?? defaultValue;
    }
  } catch (error) {
    console.error(`Failed to retrieve ${key}:`, error);
    return defaultValue;
  }
}

// Helper functions for specific keys
export async function setNewsletters(newsletters: any) {
  return setStorageItem(STORAGE_KEYS.newsletters, newsletters);
}

export async function getNewsletters(defaultValue: any) {
  return getStorageItem(STORAGE_KEYS.newsletters, defaultValue);
}

export async function setLikedPosts(likedPosts: Set<number>) {
  return setStorageItem(STORAGE_KEYS.likedPosts, [...likedPosts]);
}

export async function getLikedPosts(defaultValue: Set<number>) {
  const array = await getStorageItem<number[]>(STORAGE_KEYS.likedPosts, [...defaultValue]);
  return new Set(array);
}

export async function setBookmarkedPosts(bookmarkedPosts: Set<number>) {
  return setStorageItem(STORAGE_KEYS.bookmarkedPosts, [...bookmarkedPosts]);
}

export async function getBookmarkedPosts(defaultValue: Set<number>) {
  const array = await getStorageItem<number[]>(STORAGE_KEYS.bookmarkedPosts, [...defaultValue]);
  return new Set(array);
}

export async function setLoginData(loginData: any) {
  return setStorageItem(STORAGE_KEYS.loginData, loginData);
}

export async function getLoginData(defaultValue: any) {
  return getStorageItem(STORAGE_KEYS.loginData, defaultValue);
}

export async function setSignupData(signupData: any) {
  return setStorageItem(STORAGE_KEYS.signupData, signupData);
}

export async function getSignupData(defaultValue: any) {
  return getStorageItem(STORAGE_KEYS.signupData, defaultValue);
}

export async function setUserProfile(userProfile: any) {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const userEmail = currentUser.email || 'default';
  return setStorageItem(`${STORAGE_KEYS.userProfile}_${userEmail}`, userProfile);
}

export async function getUserProfile(defaultValue: any) {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const userEmail = currentUser.email || 'default';
  return getStorageItem(`${STORAGE_KEYS.userProfile}_${userEmail}`, defaultValue);
}

export async function setAccountSettings(accountSettings: any) {
  let userId = 'default';
  try {
    const { supabase } = await import('./supabase');
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.id) userId = user.id;
  } catch (error) {
    console.warn('Could not get user for account settings, using default:', error);
  }
  return setStorageItem(`${STORAGE_KEYS.accountSettings}_${userId}`, accountSettings);
}

export async function getAccountSettings(defaultValue: any) {
  let userId = 'default';
  try {
    const { supabase } = await import('./supabase');
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.id) userId = user.id;
  } catch (error) {
    console.warn('Could not get user for account settings, using default:', error);
  }
  return getStorageItem(`${STORAGE_KEYS.accountSettings}_${userId}`, defaultValue);
}

export async function setSearchQuery(searchQuery: string) {
  return setStorageItem(STORAGE_KEYS.searchQuery, searchQuery);
}

export async function getSearchQuery(defaultValue: string) {
  return getStorageItem(STORAGE_KEYS.searchQuery, defaultValue);
}
