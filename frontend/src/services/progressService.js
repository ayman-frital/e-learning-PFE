import apiClient from '../utils/apiClient';
import { ENDPOINTS } from '../config/constants';
import { handleAPIError } from '../utils/errorHandler';

const progressService = {
  /**
   * Mark a lesson as complete
   * @param {string} lessonId
   * @param {string} moduleId
   * @param {string} learningPathId
   */
  markLessonComplete: async (lessonId, moduleId, learningPathId) => {
    try {
      const response = await apiClient.post(
        ENDPOINTS.PROGRESS.COMPLETE,
        { lessonId, moduleId, learningPathId }
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  getPathProgress: async (pathId) => {
    try {
      const response = await apiClient.get(ENDPOINTS.PROGRESS.GET_PATH_PROGRESS(pathId));
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  getUserDashboard: async () => {
    try {
      const response = await apiClient.get(ENDPOINTS.PROGRESS.GET_DASHBOARD);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  updateProgress: async (lessonId, moduleId, learningPathId, lastPosition) => {
    try {
      const response = await apiClient.post('/progress/update', {
        lessonId, moduleId, learningPathId, lastPosition
      });
      return response.data.data || response.data;
    } catch (error) {
      // Silent fail for background updates
      console.error('Failed to update progress', error);
    }
  },

  getLessonProgress: async (lessonId) => {
    try {
      const response = await apiClient.get(`/progress/lesson/${lessonId}`);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  }
};

export default progressService;
