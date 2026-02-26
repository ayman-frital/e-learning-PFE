/**
 * Create Course Feature - Instructor course creation
 * User action: Create new course, Update course, Publish course
 */

// UI Components
export { CreateCourseForm } from './ui/CreateCourseForm';
export { CourseSteps } from './ui/CourseSteps';
export { CoursePreview } from './ui/CoursePreview';

// Hooks
export { useCreateCourse } from './model/hooks/useCreateCourse';
export { useCourseForm } from './model/hooks/useCourseForm';

// Types
export type { CreateCourseState } from './model/types';
