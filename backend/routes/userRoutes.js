import express from "express";
import {getAllUsers,toggleAdmin, blockUser, deleteUser, signup, login, logout, forgotPassword, resetPassword, updateUser, contact} from "../controllers/userController.js"
import checkAuth from "../middlewares/checkAuth.js";
import { authenticate, requireAdmin } from '../middlewares/authorizationMiddleware.js';
import { handleValidationErrors } from '../middlewares/validationHandler.js';
import { authLimiter, strictLimiter } from '../middlewares/rateLimiter.js';
import {
  signupValidators,
  loginValidators,
  forgotPasswordValidators,
  resetPasswordValidators,
  updateUserValidators,
  contactValidators,
  toggleAdminValidators,
  deleteUserValidators
} from '../middlewares/validators.js';

const router = express.Router();

router.delete('/:id', authenticate, requireAdmin, strictLimiter, deleteUserValidators, handleValidationErrors, deleteUser)
router.get('/allUsers', authenticate, requireAdmin, getAllUsers)
router.put('/:userId/toggle-admin', authenticate, requireAdmin, strictLimiter, toggleAdminValidators, handleValidationErrors, toggleAdmin)
router.put('/:userId/block', authenticate, requireAdmin, strictLimiter, toggleAdminValidators, handleValidationErrors, blockUser)
router.route('/').post(authLimiter, strictLimiter, signupValidators, handleValidationErrors, signup)
router.post('/login', authLimiter, loginValidators, handleValidationErrors, login);
router.post('/logout', authenticate, logout);
router.get('/check', checkAuth);
router.post('/forgot-password', authLimiter, forgotPasswordValidators, handleValidationErrors, forgotPassword);
router.post('/reset-password/:token', authLimiter, resetPasswordValidators, handleValidationErrors, resetPassword);
router.post('/update-user', authenticate, strictLimiter, updateUserValidators, handleValidationErrors, updateUser);
router.post('/contact', authenticate, strictLimiter, contactValidators, handleValidationErrors, contact);

export default router;