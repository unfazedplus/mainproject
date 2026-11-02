import type { UserProfile } from '../types/newsletter';

const PROFILE_STORAGE_KEY = 'userProfiles';

function getProfiles(): Record<string, UserProfile> {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

export const profileCache = {
  updateProfile(userId: string, profile: UserProfile): void {
    const profiles = getProfiles();
    profiles[userId] = profile;
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profiles));
  },

  getProfile(userId: string): UserProfile | null {
    return getProfiles()[userId] || null;
  },
};
