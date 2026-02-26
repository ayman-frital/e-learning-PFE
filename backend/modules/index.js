// modules/index.js - Point d'entrée centralisé pour tous les modules

export { userRoutes, User } from './users/index.js';
export { courseRoutes, Course, CourseService } from './courses/index.js';
export { categoryRoutes, Category } from './categories/index.js';
export { enrollmentRoutes, Enrollment, EnrollmentService } from './enrollments/index.js';
export { reviewRoutes, Review, ReviewService } from './reviews/index.js';
export { communityRoutes, Community, Post, Message } from './community/index.js';
export { progressRoutes, Progress } from './progress/index.js';
export { learningPathsRoutes, LearningPath } from './learningPaths/index.js';
export { authModule } from './auth/index.js';
export { notificationsModule } from './notifications/index.js';
export { analyticsRoutes } from './analytics/index.js';
