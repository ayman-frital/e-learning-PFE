/**
 * Centralized Axios API Client
 * Handles JWT authentication and API communication
 * Supports both cookie-based (httpOnly) and header-based (Bearer token) authentication
 */

import axios from 'axios';
import { API_BASE_URL } from '../config/constants';

/**
 * Create and configure axios instance
 * Ensures cookies are sent with every request (for httpOnly JWT cookies)
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Critical: Send cookies with all requests
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

/**
 * Request interceptor - Add JWT token to headers if available
 * This provides a fallback authentication method if cookies fail
 */
apiClient.interceptors.request.use(
  (config) => {
    try {
      // Try to get token from localStorage (if stored by login response)
      const token = localStorage.getItem('jwt') || localStorage.getItem('token');
      
      if (token) {
        // Add token as Bearer token in Authorization header
        // Backend middleware supports both cookie and header authentication
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error adding authorization token:', error);
      // Continue without token - will rely on cookie-based authentication
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor - Handle authentication errors
 */
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 Unauthorized errors
    if (error.response?.status === 401) {
      // Clear any stored auth data
      localStorage.removeItem('token');
      localStorage.removeItem('jwt');
      
      // Optional: You could dispatch a logout action here if using Redux
      // dispatch(logout());
      
      // Optional: Redirect to login if not already there
      // if (window.location.pathname !== '/login') {
      //   window.location.href = '/login';
      // }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
