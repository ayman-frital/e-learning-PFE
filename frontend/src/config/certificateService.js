import apiClient from '../utils/apiClient';
import { ENDPOINTS } from '../config/constants';
import { handleAPIError } from '../utils/errorHandler';

const certificateService = {
  claimCertificate: async (learningPathId) => {
    try {
      const response = await apiClient.post(ENDPOINTS.CERTIFICATES.CLAIM, { learningPathId });
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: true });
    }
  },

  getMyCertificates: async () => {
    try {
      const response = await apiClient.get(ENDPOINTS.CERTIFICATES.GET_ALL);
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  getCertificateById: async (id) => {
    try {
      const response = await apiClient.get(ENDPOINTS.CERTIFICATES.GET_ONE(id));
      return response.data.data || response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: true });
    }
  }
};

export default certificateService;