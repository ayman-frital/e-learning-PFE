import { CourseLevel } from './course';

export interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail?: string;
  level: CourseLevel;
  totalDuration: number;
  averageRating: number;
}

export interface CourseFilter {
  page?: number;
  limit?: number;
  level?: CourseLevel;
  search?: string;
}

export interface CourseListResponse {
  items: Course[];
  total: number;
}