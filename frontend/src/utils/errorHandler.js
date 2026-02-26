/**
 * Centralized API Error Handler
 * Provides consistent error handling across the application
 */

import { HTTP_STATUS, ERROR_MESSAGES, DEBUG_MODE } from '../config/constants';
import { toast } from 'react-toastify';

/**
 * API Error Class
 */
export class APIError extends Error {
  constructor(message, status = 500, data = null) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Handle API Errors consistently
 * @param {Error} error - The error object
 * @param {Object} options - Options { showToast, logError }
 * @returns {APIError} Formatted error
 */
export const handleAPIError = (error, options = {}) => {
  const {
    showToast = true,
    logError = DEBUG_MODE,
    customMessage = null,
  } = options;

  // Log error if debug mode is on
  if (logError) {
    console.error('API Error:', error);
  }

  let status = 500;
  let message = ERROR_MESSAGES.UNKNOWN_ERROR;
  let data = null;

  // Handle Axios errors
  if (error.response) {
    // Server responded with error status
    status = error.response.status;
    data = error.response.data;
    message = customMessage || error.response.data?.message || getErrorMessageByStatus(status);
  } else if (error.request) {
    // Request made but no response
    status = 0;
    message = ERROR_MESSAGES.NETWORK_ERROR;
  } else if (error.code === 'ECONNABORTED') {
    // Timeout
    status = 408;
    message = ERROR_MESSAGES.TIMEOUT;
  } else {
    // Other errors
    message = customMessage || error.message || ERROR_MESSAGES.UNKNOWN_ERROR;
  }

  const apiError = new APIError(message, status, data);

  // Show toast notification if enabled
  if (showToast) {
    toast.error(message);
  }

  return apiError;
};

/**
 * Get error message based on HTTP status code
 * @param {number} status - HTTP status code
 * @returns {string} Error message
 */
export const getErrorMessageByStatus = (status) => {
  switch (status) {
    case HTTP_STATUS.BAD_REQUEST:
      return ERROR_MESSAGES.BAD_REQUEST;
    case HTTP_STATUS.UNAUTHORIZED:
      return ERROR_MESSAGES.UNAUTHORIZED;
    case HTTP_STATUS.FORBIDDEN:
      return ERROR_MESSAGES.FORBIDDEN;
    case HTTP_STATUS.NOT_FOUND:
      return ERROR_MESSAGES.NOT_FOUND;
    case HTTP_STATUS.INTERNAL_SERVER_ERROR:
      return ERROR_MESSAGES.SERVER_ERROR;
    case HTTP_STATUS.SERVICE_UNAVAILABLE:
      return ERROR_MESSAGES.SERVER_ERROR;
    default:
      return ERROR_MESSAGES.UNKNOWN_ERROR;
  }
};

/**
 * Check if error is authentication related
 * @param {number} status - HTTP status code
 * @returns {boolean}
 */
export const isAuthError = (status) => {
  return status === HTTP_STATUS.UNAUTHORIZED || status === HTTP_STATUS.FORBIDDEN;
};

/**
 * Check if error is retriable
 * @param {number} status - HTTP status code
 * @returns {boolean}
 */
export const isRetriableError = (status) => {
  const nonRetriableStatuses = [
    HTTP_STATUS.BAD_REQUEST,
    HTTP_STATUS.UNAUTHORIZED,
    HTTP_STATUS.FORBIDDEN,
    HTTP_STATUS.NOT_FOUND,
  ];
  return !nonRetriableStatuses.includes(status);
};

/**
 * Retry logic with exponential backoff
 * @param {Function} fn - Function to retry
 * @param {number} maxRetries - Maximum retry attempts
 * @param {number} delay - Initial delay in ms
 * @returns {Promise}
 */
export const retryWithBackoff = async (fn, maxRetries = 3, delay = 1000) => {
  let lastError;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      // Check if error is retriable
      if (error instanceof APIError && !isRetriableError(error.status)) {
        throw error;
      }

      // Wait before retrying
      if (attempt < maxRetries - 1) {
        const waitTime = delay * Math.pow(2, attempt); // Exponential backoff
        await new Promise((resolve) => setTimeout(resolve, waitTime));
      }
    }
  }

  throw lastError;
};

/**
 * Format error for display
 * @param {Error|APIError} error - The error
 * @returns {Object} Formatted error object
 */
export const formatErrorForDisplay = (error) => {
  if (error instanceof APIError) {
    return {
      message: error.message,
      status: error.status,
      details: error.data?.details || null,
      isAPIError: true,
    };
  }

  return {
    message: error.message || ERROR_MESSAGES.UNKNOWN_ERROR,
    status: null,
    details: null,
    isAPIError: false,
  };
};

/**
 * Log error to console (only in debug mode)
 * @param {string} context - Context of error
 * @param {Error} error - The error
 */
export const logError = (context, error) => {
  if (!DEBUG_MODE) return;

  console.group(`❌ ${context}`);
  console.error('Error:', error);
  if (error instanceof APIError) {
    console.error('Status:', error.status);
    console.error('Data:', error.data);
  }
  console.groupEnd();
};

export default {
  handleAPIError,
  getErrorMessageByStatus,
  isAuthError,
  isRetriableError,
  retryWithBackoff,
  formatErrorForDisplay,
  logError,
  APIError,
};
