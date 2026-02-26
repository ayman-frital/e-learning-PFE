/**
 * Enroll Course Feature - Student enrollment in courses
 * User action: Enroll in a course, View enrollment status
 */

// UI Components
export { EnrollButton } from './ui/EnrollButton';
export { EnrollmentStatus } from './ui/EnrollmentStatus';

// Hooks
export { useEnrollment } from './model/hooks/useEnrollment';
export { useEnrollCourse } from './model/hooks/useEnrollCourse';

// Types
export type { EnrollmentState } from './model/types';
