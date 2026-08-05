import { useState } from 'react';
import { User, Mail, MapPin, Calendar, Camera, Save, X, Search } from 'lucide-react';
import type { UserProfile, AccountSettings } from '../../types/newsletter';
import { ThemeToggle } from '../ThemeToggle';
import { Logo } from '../Logo';
import ThemeWrapper from '../ThemeWrapper';
import { setUserProfile as saveUserProfile } from '../../utils/storage';

interface EditProfileViewProps {
  setCurrentView: (view: 'login' | 'home' | 'article' | 'create' | 'profile' | 'edit-profile' | 'settings') => void;
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

export function EditProfileView({ setCurrentView, userProfile, setUserProfile, accountSettings, setAccountSettings }: EditProfileViewProps) {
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
      const data = await response.json();
      
      const suggestions = data.results?.map((item: any) => 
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

  const handleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const { supabase } = await import('../../utils/supabase');
      const { fallbackAuth } = await import('../../utils/fallback-auth');
      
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
          const profiles = JSON.parse(localStorage.getItem('userProfiles') || '{}');
          profiles[user.id] = editedProfile;
          localStorage.setItem('userProfiles', JSON.stringify(profiles));
          console.log('✅ Profile saved to localStorage (fallback) with user ID:', user.id);
        } else {
          console.log('✅ Profile saved to Supabase');
        }
      } else {
        // Use fallback system
        fallbackAuth.updateProfile(editedProfile);
        console.log('✅ Profile saved to localStorage');
      }

      // Update local state
      const updatedProfile = {...editedProfile};
      setUserProfile(updatedProfile);
      await saveUserProfile(updatedProfile);
      setCurrentView('profile');
    } catch (error) {
      console.error('Error saving profile:', error);
      setFileError('Failed to save profile. Please try again.');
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
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-line shadow-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button onClick={() => setCurrentView('profile')} className="flex items-center">
                <Logo className="w-14 h-14" />
              </button>
              <div className="w-px h-4 sm:h-6 bg-gray-300 dark:bg-gray-600"></div>
              <span className="text-xs sm:text-sm md:text-lg font-semibold text-ink truncate">Edit Profile</span>
            </div>
            <div className="flex items-center space-x-3">
              <ThemeToggle 
                accountSettings={accountSettings} 
                setAccountSettings={setAccountSettings}
              />
              <button 
                onClick={() => setCurrentView('profile')} 
                className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg sm:rounded-xl text-xs sm:text-sm transition-colors shadow-custom"
              >
                <X className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">Cancel</span>
              </button>
              <button 
                type="button" 
                onClick={handleSave} 
                className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg sm:rounded-xl text-xs sm:text-sm transition-colors shadow-custom"
              >
                <Save className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">Save</span><span className="hidden sm:inline"> Changes</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-surface border border-line rounded-xl p-8 shadow-custom">
          {/* Profile Picture Section */}
          <div className="text-center mb-8">
            <div className="relative inline-block">
              {editedProfile.profilePicture ? (
                <img 
                  src={editedProfile.profilePicture} 
                  alt="Profile" 
                  className="w-32 h-32 rounded-full object-cover border-4 border-orange-200"
                />
              ) : (
                <div className="w-32 h-32 gradient-orange-purple rounded-full flex items-center justify-center">
                  <User className="w-16 h-16 text-white" />
                </div>
              )}
              <label className="absolute bottom-0 right-0 w-10 h-10 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center cursor-pointer transition-colors shadow-custom">
                <Camera className="w-5 h-5 text-white" />
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  onChange={handleProfilePictureChange}
                  className="hidden"
                  title="Select an image (any size)"
                />
              </label>
            </div>
            <p className="text-sm text-ink-muted mt-3">
              Click the camera icon to upload a new picture
            </p>
            {fileError && (
              <p className="text-red-500 text-sm mt-2">{fileError}</p>
            )}
          </div>

          {/* Edit Form */}
          <div className="space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-ink mb-2">
                <User className="w-4 h-4 text-orange-500" />
                Full Name
              </label>
              <input
                type="text"
                value={editedProfile.name}
                onChange={(e) => setEditedProfile({...editedProfile, name: e.target.value})}
                className="w-full px-4 py-3 border border-line rounded-xl bg-surface-secondary text-ink focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-ink mb-2">
                <Mail className="w-4 h-4 text-teal-500" />
                Email Address
              </label>
              <input
                type="email"
                value={editedProfile.email}
                onChange={(e) => setEditedProfile({...editedProfile, email: e.target.value})}
                className="w-full px-4 py-3 border border-line rounded-xl bg-surface-secondary text-ink focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200"
                placeholder="your.email@company.com"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-ink mb-2">
                <MapPin className="w-4 h-4 text-orange-500" />
                Location
              </label>
              <div className="relative">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-ink-muted" />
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
                    className="w-full pl-10 pr-4 py-3 border border-line rounded-xl bg-surface-secondary text-ink focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                    placeholder="Search for your location"
                  />
                </div>
                {isSearchingLocation && (
                  <div className="absolute top-full left-0 right-0 bg-surface border border-line rounded-xl mt-1 p-3 text-sm text-ink-muted shadow-custom">
                    Searching...
                  </div>
                )}
                {showLocationSuggestions && locationSuggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 bg-surface border border-line rounded-xl mt-1 shadow-custom z-10">
                    {locationSuggestions.map((location, index) => (
                      <button
                        key={index}
                        className="w-full flex items-center gap-2 px-4 py-3 text-left hover:bg-surface-secondary transition-colors first:rounded-t-xl last:rounded-b-xl"
                        onClick={() => {
                          setEditedProfile({...editedProfile, location});
                          setLocationSearch(location);
                          setShowLocationSuggestions(false);
                        }}
                      >
                        <MapPin className="w-4 h-4 text-ink-muted" />
                        <span className="text-ink">{location}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-ink mb-2">
                <Calendar className="w-4 h-4 text-teal-500" />
                Department
              </label>
              <select
                value={editedProfile.department}
                onChange={(e) => setEditedProfile({...editedProfile, department: e.target.value})}
                className="w-full px-4 py-3 border border-line rounded-xl bg-surface-secondary text-ink focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200"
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
        </div>
      </div>
    </ThemeWrapper>
  );
}