/**
 * Community Management Feature - Community interactions
 * User actions: Create post, Comment, Join community, Leave community
 */

// UI Components
export { PostCreator } from './ui/PostCreator';
export { CommentThread } from './ui/CommentThread';
export { CommunityJoinButton } from './ui/CommunityJoinButton';

// Hooks
export { useCreatePost } from './model/hooks/useCreatePost';
export { useAddComment } from './model/hooks/useAddComment';
export { useCommunityMembership } from './model/hooks/useCommunityMembership';

// Types
export type { CommunityState } from './model/types';
