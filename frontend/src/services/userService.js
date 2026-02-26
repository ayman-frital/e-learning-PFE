import apiClient from '../utils/apiClient';
import { ENDPOINTS } from '../config/constants';
import { handleAPIError } from '../utils/errorHandler';

const userService = {
  // Get all users (admin only)
  getAllUsers: async () => {
    try {
      const response = await apiClient.get(ENDPOINTS.USERS.GET_ALL);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Get current user profile
  getUserProfile: async () => {
    try {
      const response = await apiClient.get(ENDPOINTS.USERS.GET_USER);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Update user profile
  updateUserProfile: async (userData) => {
    try {
      const response = await apiClient.post(ENDPOINTS.USERS.UPDATE_USER, userData);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Send contact message
  sendContactMessage: async (contactData) => {
    try {
      const response = await apiClient.post(ENDPOINTS.USERS.CONTACT, contactData);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Delete user (admin only)
  deleteUser: async (userId) => {
    try {
      const response = await apiClient.delete(ENDPOINTS.USERS.DELETE(userId));
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Toggle admin status for a user (admin only)
  toggleAdminStatus: async (userId, isAdmin) => {
    try {
      const response = await apiClient.put(ENDPOINTS.USERS.TOGGLE_ADMIN(userId), {
        isAdmin,
      });
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Block/Unblock a user (admin only)
  toggleBlockStatus: async (userId, isBlocked) => {
    try {
      const response = await apiClient.put(ENDPOINTS.USERS.BLOCK(userId), {
        isBlocked,
      });
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },
};

export default userService;
