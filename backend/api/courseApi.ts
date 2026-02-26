import apiClient from '@/shared/api/apiClient';
import { Course, CourseFilter, CourseListResponse } from './types';

interface BackendResponse<T> {
  success: boolean;
  data: T;
  pagination: { total: number; current: number; limit: number; pages: number };
}

export const courseApi = {
  getAll: async (params: CourseFilter): Promise<CourseListResponse> => {
    const response = await apiClient.get<BackendResponse<Course[]>>('/v2/courses', { params });
    return {
      items: response.data.data || [],
      total: response.data.pagination?.total || 0
    };
  },
  getOne: (id: string) => apiClient.get(`/v2/courses/${id}`),
  create: (data: unknown) => apiClient.post('/v2/courses', data),
  update: (id: string, data: unknown) => apiClient.put(`/v2/courses/${id}`, data),
  delete: (id: string) => apiClient.delete(`/v2/courses/${id}`),
  publish: (id: string) => apiClient.put(`/v2/courses/${id}/publish`),
};