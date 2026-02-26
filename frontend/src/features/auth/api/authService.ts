import apiClient from '@/shared/api/apiClient';
import { User } from '../model/authSlice';

export const authService = {
  checkAuth: async (): Promise<User> => {
    // Assuming apiClient handles base URL and credentials
    const response = await apiClient.get('/users/check');
    return response.data;
  },
  logout: async (): Promise<void> => {
    await apiClient.post('/users/logout');
  }
};