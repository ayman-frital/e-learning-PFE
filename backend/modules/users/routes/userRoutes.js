import express from "express";

import * as userController from '../controllers/userController.js';
import { validateRequest, validateId } from '../validators/userValidator.js';
import { createUserSchema, updateUserSchema } from '../validators/userValidator.js';
import { authMiddleware, authorizeRoles } from '../../../core/index.js';

const router = express.Router();

// Public Routes
router.post('/', validateRequest(createUserSchema), userController.createUser);

// Protected Routes
router.use(authMiddleware);

router.get('/me', userController.getCurrentUserProfile);
router.put('/me', validateRequest(updateUserSchema), userController.updateCurrentUserProfile);
router.post('/contact', userController.contact);

router.get('/search', userController.searchUsers);

// Admin/Management Routes (Should add admin check middleware here)
router.get('/', authorizeRoles('admin'), userController.getAllUsers);
router.get('/:id', authorizeRoles('admin'), validateId('id'), userController.getUserById);
router.put('/:id', authorizeRoles('admin'), validateId('id'), validateRequest(updateUserSchema), userController.updateUser);
router.delete('/:id', authorizeRoles('admin'), validateId('id'), userController.deleteUser);

export default router;