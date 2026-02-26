import apiClient from '../utils/apiClient';
import { ENDPOINTS } from '../config/constants';
import { handleAPIError } from '../utils/errorHandler';

const lessonService = {
  // Lessons
  getLessonsByModule: async (moduleId) => {
    try {
      const response = await apiClient.get(
        `${ENDPOINTS.LESSONS.GET_BY_MODULE(moduleId)}`
      );
      // Response: { success: true, data: { module: {...}, lessons: [...] } }
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  getLessonById: async (lessonId) => {
    try {
      const response = await apiClient.get(
        `${ENDPOINTS.LESSONS.GET_ONE(lessonId)}`
      );
      // Response: { success: true, data: {...} }
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  createLesson: async (moduleId, lessonData) => {
    try {
      const response = await apiClient.post(
        `${ENDPOINTS.LESSONS.CREATE(moduleId)}`,
        lessonData
      );
      // Response: { success: true, data: {...} }
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  updateLesson: async (lessonId, lessonData) => {
    try {
      const response = await apiClient.put(
        `${ENDPOINTS.LESSONS.UPDATE(lessonId)}`,
        lessonData
      );
      // Response: { success: true, data: {...} }
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  deleteLesson: async (lessonId) => {
    try {
      const response = await apiClient.delete(
        `${ENDPOINTS.LESSONS.DELETE(lessonId)}`
      );
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  reorderLessons: async (moduleId, lessonOrder) => {
    try {
      const response = await apiClient.post(
        `${ENDPOINTS.LESSONS.REORDER(moduleId)}`,
        { lessonOrder }
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  getLessonsByModules: async (moduleIds) => {
    try {
      const response = await apiClient.post(
        `${ENDPOINTS.LESSONS.BATCH_GET}`,
        { moduleIds }
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },
};

export default lessonService;
