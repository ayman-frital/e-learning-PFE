import { body, param, validationResult } from 'express-validator';

export const moduleValidators = {
  createModuleValidators: [
    param('pathId').isMongoId().withMessage('Invalid learning path ID'),
    body('title')
      .trim()
      .notEmpty().withMessage('Module title is required')
      .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    body('description')
      .optional()
      .trim()
      .isLength({ max: 1000 }).withMessage('Description cannot exceed 1000 characters'),
    body('order')
      .optional()
      .isInt({ min: 0 }).withMessage('Order must be a non-negative integer'),
    body('lessons')
      .optional()
      .isArray().withMessage('Lessons must be an array')
  ],

  getModuleValidators: [
    param('pathId').isMongoId().withMessage('Invalid learning path ID')
  ],

  getModuleByIdValidators: [
    param('moduleId').isMongoId().withMessage('Invalid module ID')
  ],

  updateModuleValidators: [
    param('moduleId').isMongoId().withMessage('Invalid module ID'),
    body('title')
      .optional()
      .trim()
      .notEmpty().withMessage('Title cannot be empty')
      .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    body('description')
      .optional()
      .trim()
      .isLength({ max: 1000 }).withMessage('Description cannot exceed 1000 characters'),
    body('order')
      .optional()
      .isInt({ min: 0 }).withMessage('Order must be a non-negative integer'),
    body('isPublished')
      .optional()
      .isBoolean().withMessage('isPublished must be a boolean')
  ],

  deleteModuleValidators: [
    param('moduleId').isMongoId().withMessage('Invalid module ID')
  ],

  reorderModulesValidators: [
    param('pathId').isMongoId().withMessage('Invalid learning path ID'),
    body('moduleOrder')
      .isArray({ min: 1 }).withMessage('moduleOrder must be a non-empty array')
      .custom(modules => {
        return modules.every(mod => mod.moduleId && typeof mod.order === 'number');
      }).withMessage('Each item must have moduleId and order')
  ]
};

export const lessonValidators = {
  createLessonValidators: [
    param('moduleId').isMongoId().withMessage('Invalid module ID'),
    body('title')
      .trim()
      .notEmpty().withMessage('Lesson title is required')
      .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    body('content')
      .optional()
      .trim(),
    body('videoUrl')
      .optional()
      .trim()
      .isURL().withMessage('Invalid video URL'),
    body('duration')
      .optional()
      .isInt({ min: 0 }).withMessage('Duration must be a non-negative integer (in minutes)')
  ],

  getLessonValidators: [
    param('moduleId').isMongoId().withMessage('Invalid module ID')
  ],

  getLessonByIdValidators: [
    param('lessonId').isMongoId().withMessage('Invalid lesson ID')
  ],

  updateLessonValidators: [
    param('lessonId').isMongoId().withMessage('Invalid lesson ID'),
    body('title')
      .optional()
      .trim()
      .notEmpty().withMessage('Title cannot be empty')
      .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    body('content')
      .optional()
      .trim(),
    body('videoUrl')
      .optional()
      .trim()
      .isURL().withMessage('Invalid video URL'),
    body('duration')
      .optional()
      .isInt({ min: 0 }).withMessage('Duration must be a non-negative integer'),
    body('order')
      .optional()
      .isInt({ min: 0 }).withMessage('Order must be a non-negative integer')
  ],

  deleteLessonValidators: [
    param('lessonId').isMongoId().withMessage('Invalid lesson ID')
  ],

  reorderLessonsValidators: [
    param('moduleId').isMongoId().withMessage('Invalid module ID'),
    body('lessonOrder')
      .isArray({ min: 1 }).withMessage('lessonOrder must be a non-empty array')
      .custom(lessons => {
        return lessons.every(lesson => lesson.lessonId && typeof lesson.order === 'number');
      }).withMessage('Each item must have lessonId and order')
  ],

  getLessonsByModulesValidators: [
    body('moduleIds')
      .isArray({ min: 1 }).withMessage('moduleIds must be a non-empty array')
      .custom(ids => {
        return ids.every(id => /^[0-9a-f]{24}$/.test(id));
      }).withMessage('All items must be valid MongoDB IDs')
  ]
};

/**
 * Middleware to handle validation errors
 */
export const handleModuleLessonValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation errors',
      errors: errors.array()
    });
  }
  next();
};
