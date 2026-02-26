/**
 * Update Profile Feature - User profile management
 * User action: Edit profile, Change password, Update avatar
 */

// UI Components
export { ProfileEditor } from './ui/ProfileEditor';
export { PasswordChanger } from './ui/PasswordChanger';

// Hooks
export { useUpdateProfile } from './model/hooks/useUpdateProfile';
export { useChangePassword } from './model/hooks/useChangePassword';

// Types
export type { ProfileUpdateState } from './model/types';
