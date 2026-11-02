import { useState } from 'react';
import { User, Mail, MapPin, Calendar, Camera, Save, X, Search } from 'lucide-react';
import type { UserProfile, AccountSettings } from '../../types/newsletter';
import ThemeWrapper from '../ThemeWrapper';
import { setUserProfile as saveUserProfile } from '../../utils/storage';
import { ViewHeader } from './ViewHeader';
import { useToast } from '../../hooks/useToast';

interface LocationSearchResult {
  name: string;
  admin1?: string;
  country?: string;
}

interface LocationSearchResponse {
  results?: LocationSearchResult[];
}

interface EditProfileViewProps {
  setCurrentView: (view: 'login' | 'home' | 'article' | 'create' | 'profile' | 'edit-profile' | 'settings') => void;
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

export function EditProfileView({ setCurrentView, userProfile, setUserProfile, accountSettings, setAccountSettings }: EditProfileViewProps) {
  const { showToast } = useToast();
  const [editedProfile, setEditedProfile] = useState<UserProfile>(userProfile);
  const [locationSearch, setLocationSearch] = useState(userProfile.location || '');
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);
  const [locationSuggestions, setLocationSuggestions] = useState<string[]>([]);
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);
  const [fileError, setFileError] = useState<string>('');
  const [uploading, setUploading] = useState(false);

  const searchLocations = async (query: string) => {
    if (query.length < 2) {
      setLocationSuggestions([]);
      return;
    }

    setIsSearchingLocation(true);
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
      );
      const data = await response.json() as LocationSearchResponse;
      
      const suggestions = data.results?.map((item) =>
        `${item.name}, ${item.admin1 || ''} ${item.country || ''}`.trim().replace(/,\s*,/g, ',')
      ) || [];
      setLocationSuggestions(suggestions);
    } catch (error) {
      console.error('Error searching locations:', error);
      setLocationSuggestions([]);
    } finally {
      setIsSearchingLocation(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { supabase } = await import('../../utils/supabase');
      const { profileCache } = await import('../../utils/profileCache');
      
      // Try Supabase first
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        // Upsert profile in Supabase (insert or update)
        const { error } = await supabase
          .from('profiles')
          .upsert({
            id: user.id,
            full_name: editedProfile.name,
            email: editedProfile.email,
            location: editedProfile.location,
            avatar_url: editedProfile.profilePicture,
            department: editedProfile.department
          });

        if (error) {
          console.error('Supabase upsert error:', error);
          console.log('Falling back to localStorage...');
          
          // Fall back to localStorage with Supabase user ID
          profileCache.updateProfile(user.id, editedProfile);
          console.log('✅ Profile saved to localStorage (fallback) with user ID:', user.id);
        } else {
          console.log('✅ Profile saved to Supabase');
        }
      } else {
        showToast('Your session has expired. Please sign in again.', 'warning');
        return;
      }

      // Update local state
      const updatedProfile = {...editedProfile};
      setUserProfile(updatedProfile);
      await saveUserProfile(updatedProfile);
      showToast('Profile changes saved.', 'success');
      setCurrentView('profile');
    } catch (error) {
      console.error('Error saving profile:', error);
      setFileError('Failed to save profile. Please try again.');
      showToast('Failed to save the profile. Please try again.', 'error');
    }
  };

  const compressImage = (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        const maxWidth = 600;
        const maxHeight = 600;
        let { width, height } = img;

        if (width > height) {
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = (width * maxHeight) / height;
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        ctx?.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (blob) resolve(blob);
            else reject(new Error('Failed to compress image'));
          },
          'image/jpeg',
          0.85
        );
      };

      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = URL.createObjectURL(file);
    });
  };

  const handleProfilePictureChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError('');

    if (!file) return;

    setUploading(true);

    try {
      const { supabase } = await import('../../utils/supabase');
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setFileError('You must be logged in to upload a picture.');
        setUploading(false);
        return;
      }

      const compressedBlob = await compressImage(file);
      const filePath = user.id + '/avatar-' + Date.now() + '.jpg';

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, compressedBlob, {
          contentType: 'image/jpeg',
          upsert: true,
        });

      if (uploadError) {
        console.error('Avatar upload error:', uploadError);
        setFileError('Failed to upload image. Please try again.');
        setUploading(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      setEditedProfile({
        ...editedProfile,
        profilePicture: publicUrlData.publicUrl,
      });
    } catch (error) {
      console.error('Error processing image:', error);
      setFileError('Failed to process image');
    } finally {
      setUploading(false);
    }
  };

  return (
    <ThemeWrapper>
      <ViewHeader
        title="Edit Profile"
        onBack={() => setCurrentView('profile')}
        backLabel="Profile"
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
      />

      <main className="app-container-narrow app-page">
        <div className="mb-5 sm:mb-7">
          <h1 className="page-title">Update your profile</h1>
          <p className="page-description">Keep your contact details and team information current.</p>
        </div>

        <form onSubmit={handleSave} className="app-card p-4 sm:p-8">
          <div className="border-b border-line pb-5 text-center sm:pb-7">
            <div className="relative inline-block">
              {editedProfile.profilePicture ? (
                <img 
                  src={editedProfile.profilePicture} 
                  alt="Profile" 
                  className="h-24 w-24 rounded-full border-4 border-orange-100 object-cover sm:h-32 sm:w-32"
                />
              ) : (
                <div className="gradient-orange-purple flex h-24 w-24 items-center justify-center rounded-full sm:h-32 sm:w-32">
                  <User className="h-12 w-12 text-white sm:h-16 sm:w-16" />
                </div>
              )}
              <label className={`absolute bottom-0 right-0 flex h-11 w-11 items-center justify-center rounded-full border-4 border-surface bg-orange-500 text-white shadow-custom transition-colors ${uploading ? 'cursor-wait opacity-70' : 'cursor-pointer hover:bg-orange-600'}`}>
                <Camera className="h-5 w-5" />
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  onChange={handleProfilePictureChange}
                  disabled={uploading}
                  className="hidden"
                  title="Select an image (any size)"
                />
              </label>
            </div>
            <p className="mt-3 text-sm text-ink-muted">
              {uploading ? 'Uploading profile picture...' : 'Click the camera icon to upload a new picture'}
            </p>
            {fileError && (
              <p className="mt-2 text-sm text-red-600" role="alert">{fileError}</p>
            )}
          </div>

          <div className="mt-5 space-y-5 sm:mt-7 sm:space-y-6">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-ink">
                <User className="h-4 w-4 text-orange-600" />
                Full Name
              </label>
              <input
                type="text"
                value={editedProfile.name}
                onChange={(e) => setEditedProfile({...editedProfile, name: e.target.value})}
                className="app-input px-4 py-3"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-ink">
                <Mail className="h-4 w-4 text-orange-600" />
                Email Address
              </label>
              <input
                type="email"
                value={editedProfile.email}
                onChange={(e) => setEditedProfile({...editedProfile, email: e.target.value})}
                className="app-input px-4 py-3"
                placeholder="your.email@company.com"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-ink">
                <MapPin className="h-4 w-4 text-orange-600" />
                Location
              </label>
              <div className="relative">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                  <input
                    type="text"
                    value={locationSearch}
                    onChange={(e) => {
                      const value = e.target.value;
                      setLocationSearch(value);
                      setEditedProfile({...editedProfile, location: value});
                      setShowLocationSuggestions(true);
                      searchLocations(value);
                    }}
                    onFocus={() => setShowLocationSuggestions(true)}
                    className="app-input py-3 pl-10 pr-4"
                    placeholder="Search for your location"
                  />
                </div>
                {isSearchingLocation && (
                  <div className="absolute left-0 right-0 top-full z-20 mt-1 rounded-xl border border-line bg-surface p-3 text-sm text-ink-muted shadow-custom">
                    Searching...
                  </div>
                )}
                {showLocationSuggestions && locationSuggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-60 overflow-y-auto rounded-xl border border-line bg-surface py-1 shadow-custom">
                    {locationSuggestions.map((location, index) => (
                      <button
                        type="button"
                        key={index}
                        className="flex min-h-11 w-full items-center gap-2 px-4 py-3 text-left transition-colors hover:bg-surface-secondary"
                        onClick={() => {
                          setEditedProfile({...editedProfile, location});
                          setLocationSearch(location);
                          setShowLocationSuggestions(false);
                        }}
                      >
                        <MapPin className="h-4 w-4 shrink-0 text-ink-muted" />
                        <span className="text-ink">{location}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-ink">
                <Calendar className="h-4 w-4 text-orange-600" />
                Department
              </label>
              <select
                value={editedProfile.department}
                onChange={(e) => setEditedProfile({...editedProfile, department: e.target.value})}
                className="app-input px-4 py-3"
              >
                <option value="Product Team">Product Team</option>
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Customer Success">Customer Success</option>
                <option value="Operations">Operations</option>
                <option value="HR">HR</option>
              </select>
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setCurrentView('profile')} className="btn-secondary px-5">
              <X className="h-4 w-4" />
              Cancel
            </button>
            <button type="submit" className="btn-primary px-5">
              <Save className="h-4 w-4" />
              Save Changes
            </button>
          </div>
        </form>
      </main>
    </ThemeWrapper>
  );
}
