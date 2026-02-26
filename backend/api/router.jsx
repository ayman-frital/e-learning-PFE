import { createBrowserRouter, Navigate } from 'react-router-dom';
import { publicRoutes } from './routes/public.routes';
import { studentRoutes } from './routes/student.routes';
import { instructorRoutes } from './routes/instructor.routes';
import { adminRoutes } from './routes/admin.routes';

export const router = createBrowserRouter([
  publicRoutes,
  studentRoutes,
  instructorRoutes,
  adminRoutes,
  { path: '*', element: <Navigate to="/" replace /> },
]);