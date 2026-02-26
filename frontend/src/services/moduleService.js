import apiClient from '../utils/apiClient';
import { API_BASE_URL, ENDPOINTS } from '../config/constants';
import { handleAPIError } from '../utils/errorHandler';

const moduleService = {
  // Modules
  getModulesByPath: async (pathId) => {
    try {
      const response = await apiClient.get(
        `${ENDPOINTS.MODULES.GET_BY_PATH(pathId)}`
      );
      // Response: { success: true, data: { learningPath, modules, totalModules, totalLessons } }
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  getModuleById: async (moduleId) => {
    try {
      const response = await apiClient.get(
        `${ENDPOINTS.MODULES.GET_ONE(moduleId)}`
      );
      // Response: { success: true, data: {...} }
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  createModule: async (pathId, moduleData) => {
    try {
      const response = await apiClient.post(
        `${ENDPOINTS.MODULES.CREATE(pathId)}`,
        moduleData
      );
      // Response: { success: true, data: {...} }
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  updateModule: async (moduleId, moduleData) => {
    try {
      const response = await apiClient.put(
        `${ENDPOINTS.MODULES.UPDATE(moduleId)}`,
        moduleData
      );
      // Response: { success: true, data: {...} }
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  deleteModule: async (moduleId) => {
    try {
      const response = await apiClient.delete(
        `${ENDPOINTS.MODULES.DELETE(moduleId)}`
      );
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  reorderModules: async (pathId, moduleOrder) => {
    try {
      const response = await apiClient.post(
        `${ENDPOINTS.MODULES.REORDER(pathId)}`,
        { moduleOrder }
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },
};

export default moduleService;
