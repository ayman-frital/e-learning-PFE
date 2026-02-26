/**
 * Exemple: modules/users/routes/userRoutes.refactored.js
 * Routes Réfactorisées avec Validateurs et Middlewares
 */

import express from 'express';
import * as userController from '../controllers/userController.js';
import { validateRequest, validateId } from '../validators/userValidator.js';
import { createUserSchema, updateUserSchema } from '../validators/userValidator.js';
import { authMiddleware } from '../../../core/middlewares/authMiddleware.js';

const router = express.Router();

/**
 * Routes Publiques (Pas d'authentification requise)
 */

// Créer un nouvel utilisateur
router.post('/', validateRequest(createUserSchema), userController.createUser);

/**
 * Routes Protégées (Authentification requise)
 */

// Récupérer le profil actuel
router.get('/me', authMiddleware, userController.getCurrentUserProfile);

// Mettre à jour le profil actuel
router.put('/me', authMiddleware, validateRequest(updateUserSchema), userController.updateCurrentUserProfile);

// Rechercher des utilisateurs
router.get('/search', authMiddleware, userController.searchUsers);

// Récupérer tous les utilisateurs (Sera protégé par des permissions ultérieurement)
router.get('/', authMiddleware, userController.getAllUsers);

// Récupérer un utilisateur spécifique
router.get('/:id', authMiddleware, validateId('id'), userController.getUserById);

// Mettre à jour un utilisateur
router.put('/:id', authMiddleware, validateId('id'), validateRequest(updateUserSchema), userController.updateUser);

// Supprimer un utilisateur
router.delete('/:id', authMiddleware, validateId('id'), userController.deleteUser);

export default router;
