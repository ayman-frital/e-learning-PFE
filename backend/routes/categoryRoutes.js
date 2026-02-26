import express from 'express';
import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  getCategoriesWithStats
} from '../controllers/categoryController.js';
import { authenticate, requireAdmin } from '../middlewares/authorizationMiddleware.js';
import { strictLimiter } from '../middlewares/rateLimiter.js';
import { handleValidationErrors } from '../middlewares/validationHandler.js';
import {
  createCategoryValidators,
  updateCategoryValidators,
  deleteCategoryValidators,
  getCategoryValidators
} from '../middlewares/validators.js';

const router = express.Router();

// Create category (admin only)
router.post(
  '/categories',
  authenticate,
  requireAdmin,
  strictLimiter,
  createCategoryValidators,
  handleValidationErrors,
  createCategory
);

// Get all categories (public with isActive filter, admin can see all)
router.get(
  '/categories',
  getAllCategories
);

// Get categories with statistics
router.get(
  '/categories/stats',
  getCategoriesWithStats
);

// Get single category by ID
router.get(
  '/categories/:categoryId',
  getCategoryValidators,
  handleValidationErrors,
  getCategoryById
);

// Update category (admin only)
router.put(
  '/categories/:categoryId',
  authenticate,
  requireAdmin,
  strictLimiter,
  updateCategoryValidators,
  handleValidationErrors,
  updateCategory
);

// Delete category (admin only)
router.delete(
  '/categories/:categoryId',
  authenticate,
  requireAdmin,
  strictLimiter,
  deleteCategoryValidators,
  handleValidationErrors,
  deleteCategory
);

export default router;
