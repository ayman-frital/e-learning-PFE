/**
 * Centralized Configuration and Constants
 * All hardcoded values and environment variables should be defined here
 */

// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'NeoLearn';
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0';
export const DEBUG_MODE = import.meta.env.VITE_DEBUG === 'true';

// API Endpoints
export const ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/users/login',
    LOGOUT: '/users/logout',
    SIGNUP: '/users',
    CHECK: '/users/check',
    FORGOT_PASSWORD: '/users/forgot-password',
    RESET_PASSWORD: (token) => `/users/reset-password/${token}`,
  },

  // Users
  USERS: {
    GET_USER: '/users/get-user',
    UPDATE_USER: '/users/update-user',
    CONTACT: '/users/contact',
    GET_ALL: '/users/allUsers',
    DELETE: (id) => `/users/${id}`,
    TOGGLE_ADMIN: (id) => `/users/${id}/toggle-admin`,
    BLOCK: (id) => `/users/${id}/block`,
  },

  // Posts
  POSTS: {
    GET_ALL: '/posts',
    GET_ONE: (id) => `/posts/${id}`,
    CREATE: '/posts',
    UPDATE: (id) => `/posts/${id}`,
    DELETE: (id) => `/posts/${id}`,
    LIKE: (id) => `/posts/like/${id}`,
  },

  // Communities
  COMMUNITIES: {
    GET_SUBCATEGORIES: '/communities/subcategories',
    GET_MESSAGES: (subcategory) => `/communities/${subcategory}/messages`,
    GET_MEMBERS: (subcategory) => `/communities/${subcategory}/members`,
    GET_MEMBERSHIP: (subcategory) => `/communities/${subcategory}/membership`,
    JOIN: (subcategory) => `/communities/join/${subcategory}`,
    LEAVE: (subcategory) => `/communities/leave/${subcategory}`,
    CREATE: '/communities',
    UPDATE: (id) => `/communities/${id}`,
    DELETE: (id) => `/communities/${id}`,
    DELETE_SUBCATEGORY: (id) => `/communities/subcategory/${id}`,
  },

  // Learning Paths
  LEARNING_PATHS: {
    GET_ALL: '/learning-paths',
    GET_ONE: (id) => `/learning-paths/${id}`,
    CREATE: '/learning-paths',
    UPDATE: (id) => `/learning-paths/${id}`,
    DELETE: (id) => `/learning-paths/${id}`,
  },

  // Modules
  MODULES: {
    GET_BY_PATH: (pathId) => `/path/${pathId}/modules`,
    GET_ONE: (id) => `/modules/${id}`,
    CREATE: (pathId) => `/path/${pathId}/modules`,
    UPDATE: (id) => `/modules/${id}`,
    DELETE: (id) => `/modules/${id}`,
    REORDER: (pathId) => `/path/${pathId}/modules/reorder`,
  },

  // Lessons
  LESSONS: {
    GET_BY_MODULE: (moduleId) => `/modules/${moduleId}/lessons`,
    GET_ONE: (id) => `/lessons/${id}`,
    CREATE: (moduleId) => `/modules/${moduleId}/lessons`,
    UPDATE: (id) => `/lessons/${id}`,
    DELETE: (id) => `/lessons/${id}`,
    REORDER: (moduleId) => `/modules/${moduleId}/lessons/reorder`,
    BATCH_GET: '/lessons/batch',
  },

  // Progress
  PROGRESS: {
    COMPLETE: '/progress/complete',
    GET_PATH_PROGRESS: (pathId) => `/progress/path/${pathId}`,
    GET_DASHBOARD: '/progress/dashboard',
  },

  // Certificates
  CERTIFICATES: {
    CLAIM: '/certificates/claim',
    GET_ALL: '/certificates',
    GET_ONE: (id) => `/certificates/${id}`,
  },

  // Upload
  UPLOAD: {
    ICON: '/upload-icon',
  },
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'You are not authorized. Please login.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'Resource not found.',
  BAD_REQUEST: 'Bad request. Please check your input.',
  UNKNOWN_ERROR: 'An unknown error occurred. Please try again.',
  TIMEOUT: 'Request timeout. Please try again.',
};

// Request Timeouts (in milliseconds)
export const TIMEOUTS = {
  SHORT: 5000,      // 5 seconds
  MEDIUM: 10000,    // 10 seconds
  LONG: 30000,      // 30 seconds
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};

// Status Constants
export const STATUS = {
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
  IDLE: 'idle',
};

// Progress Status
export const PROGRESS_STATUS = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
};

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  MODERATOR: 'moderator',
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  ADMIN: '/admin',
  PROFILE: '/profile',
  LEARNING_PATHS: '/learning-paths',
  PROGRESS: '/progress',
  BLOG: '/blog',
  COMMUNITIES: '/communities',
  CONTACT: '/contact',
  ABOUT: '/about',
  CERTIFICATES: '/certificates',
};

// Validation
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 6,
  USERNAME_MIN_LENGTH: 3,
  USERNAME_MAX_LENGTH: 50,
};

// Toast Notifications
export const TOAST_CONFIG = {
  POSITION: 'top-right',
  AUTO_CLOSE: 3000,
  HIDE_PROGRESS_BAR: false,
  CLOSE_ON_CLICK: true,
  PAUSE_ON_HOVER: true,
  DRAGGABLE: true,
};

// Export all config
export default {
  API_BASE_URL,
  SOCKET_URL,
  APP_NAME,
  APP_VERSION,
  DEBUG_MODE,
  ENDPOINTS,
  HTTP_STATUS,
  ERROR_MESSAGES,
  TIMEOUTS,
  PAGINATION,
  STATUS,
  PROGRESS_STATUS,
  USER_ROLES,
  STORAGE_KEYS,
  ROUTES,
  VALIDATION,
  TOAST_CONFIG,
};
