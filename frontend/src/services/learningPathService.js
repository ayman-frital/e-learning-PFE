import apiClient from '../utils/apiClient';
import { ENDPOINTS } from '../config/constants';
import { handleAPIError } from '../utils/errorHandler';

const learningPathService = {
  // Get all learning paths
  getAllLearningPaths: async (includeUnpublished = false) => {
    try {
      const params = new URLSearchParams();
      if (includeUnpublished) {
        params.append('includeAll', 'true');
      }
      // CORRECTED: Ensure the base endpoint is used without any incorrect prefixes.
      // The error "404 on /api/users/learning-paths" indicates a hardcoded incorrect path was used somewhere.
      const response = await apiClient.get(ENDPOINTS.LEARNING_PATHS.GET_ALL, { params });
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Get learning paths by category
  getLearningPathsByCategory: async (categoryId, includeUnpublished = false) => {
    try {
      const params = new URLSearchParams();
      params.append('categoryId', categoryId);
      if (includeUnpublished) {
        params.append('includeAll', 'true');
      }
      const response = await apiClient.get(ENDPOINTS.LEARNING_PATHS.GET_ALL, { params });
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Get single learning path
  getLearningPathById: async (pathId) => {
    try {
      const response = await apiClient.get(ENDPOINTS.LEARNING_PATHS.GET_ONE(pathId));
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Create learning path
  createLearningPath: async (pathData) => {
    try {
      // Ensure categoryId is passed as category in the backend
      const payload = {
        categoryId: pathData.category || pathData.categoryId,
        name: pathData.name,
        description: pathData.description,
        technologies: pathData.technologies || [],
        isPublished: pathData.isPublished || false,
      };
      
      const response = await apiClient.post(
        `${ENDPOINTS.LEARNING_PATHS.CREATE}`,
        payload
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Update learning path
  updateLearningPath: async (pathId, pathData) => {
    try {
      const response = await apiClient.put(
        `${ENDPOINTS.LEARNING_PATHS.UPDATE(pathId)}`,
        pathData
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Delete learning path
  deleteLearningPath: async (pathId) => {
    try {
      const response = await apiClient.delete(
        `${ENDPOINTS.LEARNING_PATHS.DELETE(pathId)}`
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Upload icon for technologies
  uploadIcon: async (file) => {
    try {
      const formData = new FormData();
      formData.append('icon', file);

      const response = await apiClient.post(
        `${ENDPOINTS.UPLOAD.ICON}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },
};

export default learningPathService;
