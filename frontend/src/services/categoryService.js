import apiClient from '../utils/apiClient';
import { handleAPIError } from '../utils/errorHandler';

const categoryService = {
  // Get all categories
  getAllCategories: async (includeInactive = false) => {
    try {
      const response = await apiClient.get(
        `/categories?includeInactive=${includeInactive}`
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Get categories with stats
  getCategoriesWithStats: async () => {
    try {
      const response = await apiClient.get('/categories/stats');
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Get single category
  getCategoryById: async (categoryId) => {
    try {
      const response = await apiClient.get(`/categories/${categoryId}`);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Create category
  createCategory: async (categoryData) => {
    try {
      const response = await apiClient.post('/categories', categoryData);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Update category
  updateCategory: async (categoryId, categoryData) => {
    try {
      const response = await apiClient.put(
        `/categories/${categoryId}`,
        categoryData
      );
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  // Delete category
  deleteCategory: async (categoryId) => {
    try {
      const response = await apiClient.delete(`/categories/${categoryId}`);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },
};

export default categoryService;
