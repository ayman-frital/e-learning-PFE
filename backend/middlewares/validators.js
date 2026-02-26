import { body, param, query, validationResult } from 'express-validator';

/**
 * USER VALIDATORS
 */

export const signupValidators = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores')
    .escape(),
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail()
    .trim(),
  body('password')
    .isLength({ min: 8, max: 50 })
    .withMessage('Password must be between 8 and 50 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
];

export const loginValidators = [
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail()
    .trim(),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password is required'),
];

export const forgotPasswordValidators = [
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail()
    .trim(),
];

export const resetPasswordValidators = [
  param('token')
    .trim()
    .notEmpty()
    .withMessage('Reset token is required'),
  body('password')
    .isLength({ min: 8, max: 50 })
    .withMessage('Password must be between 8 and 50 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),
];

export const updateUserValidators = [
  body('username')
    .optional()
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores')
    .escape(),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail()
    .trim(),
  body('password')
    .optional()
    .isLength({ min: 8, max: 50 })
    .withMessage('Password must be between 8 and 50 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain uppercase, lowercase, and numbers'),
];

export const contactValidators = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters')
    .escape(),
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail()
    .trim(),
  body('message')
    .trim()
    .isLength({ min: 10, max: 5000 })
    .withMessage('Message must be between 10 and 5000 characters')
    .escape(),
];

export const toggleAdminValidators = [
  param('userId')
    .isMongoId()
    .withMessage('Invalid user ID'),
  body('isAdmin')
    .isBoolean()
    .withMessage('isAdmin must be a boolean'),
];

export const deleteUserValidators = [
  param('id')
    .isMongoId()
    .withMessage('Invalid user ID'),
];

/**
 * POST VALIDATORS
 */

export const createPostValidators = [
  body('text')
    .trim()
    .isLength({ min: 1, max: 5000 })
    .withMessage('Post text must be between 1 and 5000 characters')
    .escape(),
  body('title')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Title must be less than 200 characters')
    .escape(),
];

export const likePostValidators = [
  param('id')
    .isMongoId()
    .withMessage('Invalid post ID'),
];

export const commentPostValidators = [
  param('id')
    .isMongoId()
    .withMessage('Invalid post ID'),
  body('text')
    .trim()
    .isLength({ min: 1, max: 2000 })
    .withMessage('Comment must be between 1 and 2000 characters')
    .escape(),
];

export const likeCommentValidators = [
  param('id')
    .isMongoId()
    .withMessage('Invalid post ID'),
  param('comment_id')
    .isMongoId()
    .withMessage('Invalid comment ID'),
];

export const replyCommentValidators = [
  param('id')
    .isMongoId()
    .withMessage('Invalid post ID'),
  param('comment_id')
    .isMongoId()
    .withMessage('Invalid comment ID'),
  body('text')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Reply must be between 1 and 1000 characters')
    .escape(),
];

export const updatePostValidators = [
  param('id')
    .isMongoId()
    .withMessage('Invalid post ID'),
  body('title')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Title must be less than 200 characters')
    .escape(),
  body('text')
    .optional()
    .trim()
    .isLength({ min: 1, max: 5000 })
    .withMessage('Post text must be between 1 and 5000 characters')
    .escape(),
];

export const deletePostValidators = [
  param('id')
    .isMongoId()
    .withMessage('Invalid post ID'),
];

export const deleteCommentValidators = [
  param('id')
    .isMongoId()
    .withMessage('Invalid post ID'),
  param('comment_id')
    .isMongoId()
    .withMessage('Invalid comment ID'),
];

export const deleteReplyValidators = [
  param('id')
    .isMongoId()
    .withMessage('Invalid post ID'),
  param('comment_id')
    .isMongoId()
    .withMessage('Invalid comment ID'),
  param('reply_id')
    .isMongoId()
    .withMessage('Invalid reply ID'),
];

/**
 * COMMUNITY VALIDATORS
 */

export const createCommunityValidators = [
  body('name')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Community name must be between 3 and 100 characters')
    .escape(),
  body('slug')
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('Slug must be between 3 and 50 characters')
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Slug can only contain lowercase letters, numbers, and hyphens')
    .toLowerCase(),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters')
    .escape(),
];

export const joinCommunityValidators = [
  param('subcategory')
    .trim()
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Invalid subcategory format'),
];

export const leaveCommunityValidators = [
  param('subcategory')
    .trim()
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Invalid subcategory format'),
];

export const removeMemberValidators = [
  param('subcategory')
    .trim()
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Invalid subcategory format'),
  body('userId')
    .isMongoId()
    .withMessage('Invalid user ID'),
];

export const deleteCommunityValidators = [
  param('id')
    .isMongoId()
    .withMessage('Invalid community ID'),
];

export const getCommunityMessagesValidators = [
  param('subcategory')
    .trim()
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Invalid subcategory format'),
];

export const getCommunityMembersValidators = [
  param('subcategory')
    .trim()
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Invalid subcategory format'),
];

export const checkMembershipValidators = [
  param('subcategory')
    .trim()
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Invalid subcategory format'),
];

/**
 * LEARNING PATH VALIDATORS
 */

export const createLearningPathValidators = [
  body('categoryId')
    .isMongoId()
    .withMessage('Invalid category ID'),
  body('name')
    .trim()
    .isLength({ min: 3, max: 200 })
    .withMessage('Formation name must be between 3 and 200 characters')
    .escape(),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters')
    .escape(),
  body('technologies')
    .isArray({ min: 1 })
    .withMessage('At least one technology is required'),
];

export const updateLearningPathValidators = [
  param('pathId')
    .isMongoId()
    .withMessage('Invalid learning path ID'),
  body('categoryId')
    .optional()
    .isMongoId()
    .withMessage('Invalid category ID'),
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 200 })
    .withMessage('Formation name must be between 3 and 200 characters')
    .escape(),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters')
    .escape(),
  body('technologies')
    .optional()
    .isArray({ min: 1 })
    .withMessage('At least one technology is required'),
  body('isPublished')
    .optional()
    .isBoolean()
    .withMessage('isPublished must be a boolean'),
  body('order')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Order must be a non-negative integer'),
];

export const deleteLearningPathValidators = [
  param('pathId')
    .isMongoId()
    .withMessage('Invalid learning path ID'),
];

export const getLearningPathValidators = [
  param('pathId')
    .isMongoId()
    .withMessage('Invalid learning path ID'),
];

/**
 * RESOURCE VALIDATORS
 */

export const resourceValidators = [
  param('pathId')
    .isMongoId()
    .withMessage('Invalid learning path ID'),
  param('techId')
    .isMongoId()
    .withMessage('Invalid technology ID'),
];
/**
 * CATEGORY VALIDATORS
 */

export const createCategoryValidators = [
  body('name')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Category name must be between 3 and 100 characters')
    .escape(),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters')
    .escape(),
  body('icon')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Icon string cannot exceed 50 characters'),
  body('color')
    .optional()
    .trim()
    .matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .withMessage('Color must be a valid hex color code'),
  body('order')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Order must be a non-negative integer'),
];

export const updateCategoryValidators = [
  param('categoryId')
    .isMongoId()
    .withMessage('Invalid category ID'),
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Category name must be between 3 and 100 characters')
    .escape(),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters')
    .escape(),
  body('icon')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Icon string cannot exceed 50 characters'),
  body('color')
    .optional()
    .trim()
    .matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .withMessage('Color must be a valid hex color code'),
  body('order')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Order must be a non-negative integer'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean'),
];

export const deleteCategoryValidators = [
  param('categoryId')
    .isMongoId()
    .withMessage('Invalid category ID'),
];

export const getCategoryValidators = [
  param('categoryId')
    .isMongoId()
    .withMessage('Invalid category ID'),
];