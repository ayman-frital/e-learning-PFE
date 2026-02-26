/**
 * FSD Architecture - Practical Examples
 * Real-world code organization patterns
 */

// ============================================
// EXAMPLE 1: Authentication Feature Flow
// ============================================

// ✅ Correct FSD Structure for Auth Feature:
//
// features/auth/
// ├── ui/
// │   ├── LoginForm.jsx            # Just UI, no logic
// │   ├── SignupForm.jsx
// │   └── PasswordResetForm.jsx
// ├── model/
// │   ├── authSlice.ts             # Redux state (actions, reducers)
// │   ├── selectors.ts             # Redux selectors (getUser, isLoading)
// │   ├── hooks/
// │   │   ├── useAuth.ts           # Custom hook for auth state
// │   │   ├── useLogin.ts          # Login logic
// │   │   └── useSignup.ts         # Signup logic
// │   └── types.ts                 # TS types (AuthState, User)
// ├── api/
// │   └── authApi.ts               # API calls (login, signup, logout)
// └── index.ts                     # Public exports

// ❌ WRONG structure (avoid):
// features/auth/
// ├── LoginForm.jsx                # All mixed together
// ├── authSlice.ts
// ├── authApi.ts
// ├── useAuth.ts
// └── types.ts

// ============================================
// EXAMPLE 2: Component Import Hierarchy
// ============================================

// ❌ BAD - Pages importing internal feature files:
// pages/dashboard/Dashboard.jsx
// import authSlice from '@/features/auth/model/authSlice';
// import loginApi from '@/features/auth/api/loginApi';

// ✅ GOOD - Pages importing public feature API:
// pages/dashboard/Dashboard.jsx
import { useAuth } from '@/features/auth';  // From index.ts
import { LoginForm } from '@/features/auth'; // From index.ts

// ❌ BAD - Using relative imports across slices:
// features/auth/ui/LoginForm.jsx
// import Button from '../../../shared/ui/Button';

// ✅ GOOD - Using absolute paths:
// features/auth/ui/LoginForm.jsx
import { Button } from '@/shared/ui';

// ============================================
// EXAMPLE 3: Entity Structure
// ============================================

// entities/user/
// ├── model.ts
// ├── api.ts
// └── index.ts

// model.ts - ONLY types and constants
export interface User {
  id: string;
  email: string;
  username: string;
  role: 'student' | 'instructor' | 'admin';
  createdAt: Date;
}

export interface UserProfile extends User {
  avatar?: string;
  bio?: string;
  enrolledCourses: string[];
}

export const USER_ROLES = {
  STUDENT: 'student',
  INSTRUCTOR: 'instructor',
  ADMIN: 'admin',
} as const;

// api.ts - ONLY data fetching
export async function fetchUser(id: string): Promise<User> {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error('Failed to fetch user');
  return response.json();
}

export async function updateUserProfile(
  id: string,
  data: Partial<UserProfile>
): Promise<UserProfile> {
  const response = await fetch(`/api/users/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update profile');
  return response.json();
}

// index.ts - PUBLIC API
export type { User, UserProfile };
export { USER_ROLES, fetchUser, updateUserProfile };

// ============================================
// EXAMPLE 4: Feature with Complex State
// ============================================

// features/create-course/
// ├── model/
// │   ├── courseSlice.ts           # Redux state
// │   ├── selectors.ts             # Queries state
// │   ├── hooks/
// │   │   ├── useCreateCourse.ts   # Main hook
// │   │   ├── useCourseValidation.ts
// │   │   ├── useCoursePreview.ts
// │   │   └── index.ts
// │   └── index.ts                 # Export all
// ├── ui/
// │   ├── CreateCourseForm.jsx
// │   ├── CourseBasicInfo.jsx
// │   ├── CourseContent.jsx
// │   ├── CoursePreview.jsx
// │   └── index.ts
// ├── api/
// │   ├── courseApi.ts             # API calls
// │   └── index.ts
// └── index.ts                     # Public API

// Usage in a page:
// pages/admin/CreateCourse/CreateCourse.jsx
import { CreateCourseForm } from '@/features/create-course';
import { useCreateCourse } from '@/features/create-course';

export function CreateCoursePage() {
  const { createCourse, loading, error } = useCreateCourse();

  return (
    <CreateCourseForm
      onSubmit={createCourse}
      loading={loading}
      error={error}
    />
  );
}

// ============================================
// EXAMPLE 5: Widget Composition
// ============================================

// widgets/navbar/Navbar.jsx
// Combines multiple features + entities

import { Navbar as NavbarComponent } from '@/shared/components';
import { useAuth } from '@/features/auth';      // From auth feature
import { UserMenu } from './UserMenu';          // Internal widget component
import { NavLinks } from './NavLinks';          // Internal widget component
import { Logo } from '@/shared/ui';             // From shared

export function Navbar() {
  const { user, isLoading } = useAuth();  // Uses feature hook

  return (
    <NavbarComponent>
      <Logo />
      <NavLinks />
      {user && <UserMenu user={user} />}  {/* Conditional based on feature state */}
    </NavbarComponent>
  );
}

// ============================================
// EXAMPLE 6: Page Orchestration
// ============================================

// pages/dashboard/Dashboard.jsx
// - Imports widgets and features
// - Orchestrates data loading
// - Composes the complete page

import { Sidebar } from '@/widgets/sidebar';
import { DashboardHeader } from '@/widgets/dashboard-header';
import { CourseCardGrid } from '@/widgets/course-card-grid';
import { useUserProgress } from '@/features/progress-tracking';
import { useCourses } from '@/entities/course';

export function Dashboard() {
  // Feature hooks for data
  const { stats, loading: statsLoading } = useUserProgress();
  const { courses, loading: coursesLoading } = useCourses();

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <DashboardHeader stats={stats} loading={statsLoading} />
        <CourseCardGrid courses={courses} loading={coursesLoading} />
      </div>
    </div>
  );
}

// ============================================
// EXAMPLE 7: Shared Utilities
// ============================================

// shared/utils/index.ts
export { formatDate, formatTime } from './dates';
export { truncate, capitalize } from './strings';
export { validateEmail, validatePassword } from './validators';

// Usage across all layers:
import { formatDate } from '@/shared/utils';

// ✅ Can use in:
// - pages/
// - widgets/
// - features/
// - entities/ (but rarely)
// - shared/

// ============================================
// EXAMPLE 8: Type Safety Across Layers
// ============================================

// entities/course/model.ts
export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  rating: number;
  enrolledCount: number;
}

// features/enroll-course/model/types.ts
import type { Course } from '@/entities/course';

export interface EnrollmentState {
  enrollment: {
    courseId: string;
    userId: string;
    enrolledAt: Date;
    progress: number;
  } | null;
  loading: boolean;
  error: string | null;
}

// features/enroll-course/ui/EnrollButton.tsx
interface EnrollButtonProps {
  course: Course;                    // From entity type
  onEnroll?: (courseId: string) => void;
}

export function EnrollButton({ course, onEnroll }: EnrollButtonProps) {
  // Type safe - TypeScript knows course shape
  return <button onClick={() => onEnroll?.(course.id)}>
    Enroll in {course.title}
  </button>;
}

// ============================================
// EXAMPLE 9: Avoiding Cross-Feature Imports
// ============================================

// ❌ WRONG - Feature importing another feature

// features/create-course/ui/CreateCourseForm.jsx
// import { useEnrollment } from '@/features/enroll-course';  // ❌ NO!

// ✅ CORRECT - Use shared state or events

// Use Redux for shared state:
import { useSelector } from 'react-redux';

export function CreateCourseForm() {
  const user = useSelector(state => state.auth.user);  // From app store
  // Works because auth state is in app/store, not in feature
}

// ============================================
// EXAMPLE 10: Feature Public API
// ============================================

// features/auth/index.ts
// ONLY export what's needed by other layers

export { LoginForm } from './ui/LoginForm';
export { SignupForm } from './ui/SignupForm';
export { useAuth } from './model/hooks/useAuth';
export { useLogin } from './model/hooks/useLogin';
export type { AuthState, User } from './model/types';

// DON'T export:
// ❌ export { authSlice };           // Internal
// ❌ export { authReducer };         // Internal
// ❌ export { authApi };             // Internal API
// ❌ export { LoginFormInternal };   // Private component

// Usage:
import { LoginForm, useAuth } from '@/features/auth';  // ✅ Clean!

// ============================================
// Summary: The Three Rules
// ============================================

/*
1. LAYERING
   entities → features → widgets → pages → app
   (only down, never up)

2. PUBLIC APIs
   Always export through index.ts
   Other layers use public API, not internals

3. ISOLATION
   Minimize cross-feature dependencies
   Use shared state (Redux) for communication
*/
