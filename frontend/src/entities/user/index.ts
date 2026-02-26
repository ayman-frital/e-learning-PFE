/**
 * User Entity - Pure domain model
 */

export type { User, UserRole, UserProfile } from './model';
export { fetchUser, getUserById, updateUserProfile } from './api';

// Later add hooks if needed:
// export { useUser } from './hooks';
