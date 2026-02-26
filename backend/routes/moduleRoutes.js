import express from 'express';
import {
  createModule,
  getModulesByPath,
  getModuleById,
  updateModule,
  deleteModule,
  reorderModules
} from '../controllers/moduleController.js';
import {
  createLesson,
  getLessonsByModule,
  getLessonById,
  updateLesson,
  deleteLesson,
  reorderLessons,
  getLessonsByModules
} from '../controllers/lessonController.js';
import { authenticate, requireAdmin } from '../middlewares/authorizationMiddleware.js';
import { strictLimiter } from '../middlewares/rateLimiter.js';
import {
  moduleValidators,
  lessonValidators,
  handleModuleLessonValidationErrors
} from '../middlewares/moduleValidator.js';

const router = express.Router();

// ============ MODULE ROUTES ============

// Create module (admin only)
router.post(
  '/path/:pathId/modules',
  authenticate,
  requireAdmin,
  strictLimiter,
  moduleValidators.createModuleValidators,
  handleModuleLessonValidationErrors,
  createModule
);

// Get all modules for a learning path
router.get(
  '/path/:pathId/modules',
  authenticate,
  moduleValidators.getModuleValidators,
  handleModuleLessonValidationErrors,
  getModulesByPath
);

// Get single module by ID
router.get(
  '/modules/:moduleId',
  authenticate,
  moduleValidators.getModuleByIdValidators,
  handleModuleLessonValidationErrors,
  getModuleById
);

// Update module (admin only)
router.put(
  '/modules/:moduleId',
  authenticate,
  requireAdmin,
  strictLimiter,
  moduleValidators.updateModuleValidators,
  handleModuleLessonValidationErrors,
  updateModule
);

// Delete module (admin only)
router.delete(
  '/modules/:moduleId',
  authenticate,
  requireAdmin,
  strictLimiter,
  moduleValidators.deleteModuleValidators,
  handleModuleLessonValidationErrors,
  deleteModule
);

// Reorder modules in a path (admin only)
router.post(
  '/path/:pathId/modules/reorder',
  authenticate,
  requireAdmin,
  strictLimiter,
  moduleValidators.reorderModulesValidators,
  handleModuleLessonValidationErrors,
  reorderModules
);

// ============ LESSON ROUTES ============

// Create lesson in a module (admin only)
router.post(
  '/modules/:moduleId/lessons',
  authenticate,
  requireAdmin,
  strictLimiter,
  lessonValidators.createLessonValidators,
  handleModuleLessonValidationErrors,
  createLesson
);

// Get all lessons in a module
router.get(
  '/modules/:moduleId/lessons',
  authenticate,
  lessonValidators.getLessonValidators,
  handleModuleLessonValidationErrors,
  getLessonsByModule
);

// Get single lesson by ID
router.get(
  '/lessons/:lessonId',
  authenticate,
  lessonValidators.getLessonByIdValidators,
  handleModuleLessonValidationErrors,
  getLessonById
);

// Update lesson (admin only)
router.put(
  '/lessons/:lessonId',
  authenticate,
  requireAdmin,
  strictLimiter,
  lessonValidators.updateLessonValidators,
  handleModuleLessonValidationErrors,
  updateLesson
);

// Delete lesson (admin only)
router.delete(
  '/lessons/:lessonId',
  authenticate,
  requireAdmin,
  strictLimiter,
  lessonValidators.deleteLessonValidators,
  handleModuleLessonValidationErrors,
  deleteLesson
);

// Reorder lessons in a module (admin only)
router.post(
  '/modules/:moduleId/lessons/reorder',
  authenticate,
  requireAdmin,
  strictLimiter,
  lessonValidators.reorderLessonsValidators,
  handleModuleLessonValidationErrors,
  reorderLessons
);

// Get lessons for multiple modules (batch)
router.post(
  '/lessons/batch',
  authenticate,
  strictLimiter,
  lessonValidators.getLessonsByModulesValidators,
  handleModuleLessonValidationErrors,
  getLessonsByModules
);

export default router;
