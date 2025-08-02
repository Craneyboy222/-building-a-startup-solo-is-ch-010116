/* User types */

/**
 * Represents a user in the application.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  profileSettings: ProfileSettings;
}

/**
 * Represents user profile settings.
 */
export interface ProfileSettings {
  theme: 'light' | 'dark';
  notificationsEnabled: boolean;
}

/**
 * Represents a user's profile update payload.
 */
export interface UserProfileUpdate {
  name?: string;
  email?: string;
  profileSettings?: Partial<ProfileSettings>;
}