import { body, param, query, validationResult } from 'express-validator';

// Validators for progress routes
export const progressValidators = {
  updateProgressValidators: [
    param('userId').isMongoId().withMessage('Invalid user ID'),
    param('resourceId').isMongoId().withMessage('Invalid resource ID'),
    body('percentage')
      .optional()
      .isInt({ min: 0, max: 100 })
      .withMessage('Percentage must be between 0 and 100'),
    body('timeSpent')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Time spent must be a positive number'),
    body('notes')
      .optional()
      .isString()
      .trim()
      .isLength({ max: 1000 })
      .withMessage('Notes must be less than 1000 characters')
  ],

  completeResourceValidators: [
    param('userId').isMongoId().withMessage('Invalid user ID'),
    param('resourceId').isMongoId().withMessage('Invalid resource ID')
  ],

  resetProgressValidators: [
    param('userId').isMongoId().withMessage('Invalid user ID'),
    param('resourceId').isMongoId().withMessage('Invalid resource ID')
  ],

  getProgressValidators: [
    param('userId').isMongoId().withMessage('Invalid user ID'),
    query('status')
      .optional()
      .isIn(['not_started', 'in_progress', 'completed'])
      .withMessage('Invalid status'),
    query('sortBy')
      .optional()
      .isIn(['lastAccessed', 'percentage', 'timeSpent'])
      .withMessage('Invalid sort option')
  ],

  getResourceProgressValidators: [
    param('userId').isMongoId().withMessage('Invalid user ID'),
    param('resourceId').isMongoId().withMessage('Invalid resource ID')
  ],

  getLearningPathProgressValidators: [
    param('userId').isMongoId().withMessage('Invalid user ID'),
    param('pathId').isMongoId().withMessage('Invalid learning path ID')
  ],

  deleteProgressValidators: [
    param('userId').isMongoId().withMessage('Invalid user ID'),
    param('resourceId').isMongoId().withMessage('Invalid resource ID')
  ]
};

// Handle validation errors
export const handleProgressValidationErrors = (req, res, next) => {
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
