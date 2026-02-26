import apiClient from '../utils/apiClient';
import { ENDPOINTS } from '../config/constants';
import { handleAPIError } from '../utils/errorHandler';

const communityService = {
  // Get all subcategories/communities
  getSubcategories: async () => {
    try {
      const response = await apiClient.get(ENDPOINTS.COMMUNITIES.GET_SUBCATEGORIES);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Get messages for a specific subcategory
  getMessages: async (subcategory) => {
    try {
      const response = await apiClient.get(
        ENDPOINTS.COMMUNITIES.GET_MESSAGES(subcategory)
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Get members for a specific subcategory
  getMembers: async (subcategory) => {
    try {
      const response = await apiClient.get(
        ENDPOINTS.COMMUNITIES.GET_MEMBERS(subcategory)
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Check membership for a subcategory
  checkMembership: async (subcategory) => {
    try {
      const response = await apiClient.get(
        ENDPOINTS.COMMUNITIES.GET_MEMBERSHIP(subcategory)
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Join a community
  joinCommunity: async (subcategory) => {
    try {
      const response = await apiClient.post(
        ENDPOINTS.COMMUNITIES.JOIN(subcategory)
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Leave a community
  leaveCommunity: async (subcategory) => {
    try {
      const response = await apiClient.post(
        ENDPOINTS.COMMUNITIES.LEAVE(subcategory)
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Create a new community (admin only)
  createCommunity: async (communityData) => {
    try {
      const response = await apiClient.post(
        ENDPOINTS.COMMUNITIES.CREATE,
        communityData
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Update a community (admin only)
  updateCommunity: async (communityId, communityData) => {
    try {
      const response = await apiClient.put(
        ENDPOINTS.COMMUNITIES.UPDATE(communityId),
        communityData
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Delete a community/subcategory (admin only)
  deleteSubcategory: async (subcategoryId) => {
    try {
      const response = await apiClient.delete(
        ENDPOINTS.COMMUNITIES.DELETE_SUBCATEGORY(subcategoryId)
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Delete a general community (admin only)
  deleteCommunity: async (communityId) => {
    try {
      const response = await apiClient.delete(
        ENDPOINTS.COMMUNITIES.DELETE(communityId)
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },
};

export default communityService;
