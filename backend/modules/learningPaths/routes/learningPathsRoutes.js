import express from 'express';
import { 
  createLearningPath,
  getAllLearningPaths,
  getLearningPathById,
  updateLearningPath,
  deleteLearningPath,
  getTechnologyDetails
} from '../controllers/learningPathController.js';
import { authenticate, requireAdmin } from '../middlewares/authorizationMiddleware.js';
import { handleValidationErrors } from '../middlewares/validationHandler.js';
import { strictLimiter } from '../middlewares/rateLimiter.js';
import {
  createLearningPathValidators,
  updateLearningPathValidators,
  deleteLearningPathValidators,
  getLearningPathValidators
} from '../middlewares/validators.js';

const router = express.Router();

// Create learning path (admin only)
router.post(
  '/learning-paths',
  authenticate,
  requireAdmin,
  strictLimiter,
  createLearningPathValidators,
  handleValidationErrors,
  createLearningPath
);

// Get all learning paths (public by default, filtered by query)
router.get(
  '/learning-paths',
  getAllLearningPaths
);

// Get single learning path by ID
router.get(
  '/learning-paths/:pathId',
  authenticate,
  getLearningPathValidators,
  handleValidationErrors,
  getLearningPathById
);

// Update learning path (admin only)
router.put(
  '/learning-paths/:pathId',
  authenticate,
  requireAdmin,
  strictLimiter,
  updateLearningPathValidators,
  handleValidationErrors,
  updateLearningPath
);

// Delete learning path (admin only)
router.delete(
  '/learning-paths/:pathId',
  authenticate,
  requireAdmin,
  strictLimiter,
  deleteLearningPathValidators,
  handleValidationErrors,
  deleteLearningPath
);

// Get technology details
router.get(
  '/learning-paths/:pathId/technology/:techId',
  authenticate,
  getLearningPathValidators,
  handleValidationErrors,
  getTechnologyDetails
);

export default router;