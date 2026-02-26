/**
 * Exemple: modules/users/services/userService.js
 * Pattern de Service pour la logique métier
 */

import User from '../models/userModel.js';
import { logger } from '../../../core/utils/logger.js';

export class UserService {
  /**
   * Récupère un utilisateur par son ID
   */
  static async getUserById(userId) {
    try {
      const user = await User.findOne({ _id: userId, deletedAt: null }).select('-password');
      if (!user) {
        throw new Error('Utilisateur non trouvé');
      }
      return user;
    } catch (error) {
      logger.error(`Erreur lors de la récupération d'utilisateur: ${error.message}`);
      throw error;
    }
  }

  /**
   * Récupère tous les utilisateurs
   */
  static async getAllUsers(filter = {}, options = {}) {
    try {
      const { page = 1, limit = 10, sort = '-createdAt' } = options;

      const skip = (page - 1) * limit;

      const users = await User.find({ ...filter, deletedAt: null })
        .select('-password')
        .sort(sort)
        .limit(limit)
        .skip(skip);

      const total = await User.countDocuments({ ...filter, deletedAt: null });

      return {
        users,
        pagination: {
          current: page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      logger.error(`Erreur lors de la récupération des utilisateurs: ${error.message}`);
      throw error;
    }
  }

  /**
   * Crée un nouvel utilisateur
   */
  static async createUser(userData) {
    try {
      const {
        username,
        email,
        password,
        role,
        organizationId,
      } = userData;

      // Vérifier si l'utilisateur existe déjà
      const existingUser = await User.findOne({ email: email.toLowerCase(), deletedAt: null });
      if (existingUser) {
        throw new Error('Un utilisateur avec cet email existe déjà');
      }

      const newUser = new User({
        username,
        email: email.toLowerCase(),
        password,
        role,
        organizationId,
      });

      await newUser.save();
      logger.info(`Nouvel utilisateur créé: ${email}`);

      return this.getUserById(newUser._id);
    } catch (error) {
      logger.error(`Erreur lors de la création d'utilisateur: ${error.message}`);
      throw error;
    }
  }

  /**
   * Met à jour un utilisateur
   */
  static async updateUser(userId, updateData) {
    try {
      const { password, email, ...safeData } = updateData;

      // Ne pas permettre la mise à jour du password ici
      if (password) {
        throw new Error('Utilisez le contrôleur de changement de password');
      }

      const user = await User.findOneAndUpdate(
        { _id: userId, deletedAt: null },
        { ...safeData },
        { new: true, runValidators: true }
      ).select('-password');

      if (!user) {
        throw new Error('Utilisateur non trouvé');
      }

      logger.info(`Utilisateur mis à jour: ${userId}`);
      return user;
    } catch (error) {
      logger.error(`Erreur lors de la mise à jour d'utilisateur: ${error.message}`);
      throw error;
    }
  }

  /**
   * Supprime un utilisateur
   */
  static async deleteUser(userId) {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        { deletedAt: new Date() },
        { new: true }
      );

      if (!user) {
        throw new Error('Utilisateur non trouvé');
      }

      logger.info(`Utilisateur supprimé (Soft Delete): ${userId}`);
      return { message: 'Utilisateur supprimé avec succès' };
    } catch (error) {
      logger.error(`Erreur lors de la suppression d'utilisateur: ${error.message}`);
      throw error;
    }
  }

  /**
   * Vérifie les credentials de l'utilisateur
   */
  static async validateUserCredentials(email, password) {
    try {
      const user = await User.findOne({ email: email.toLowerCase(), deletedAt: null });

      if (!user) {
        throw new Error('Email ou password incorrect');
      }

      // Vérification du password (adapter à votre implémentation)
      // const isPasswordValid = await bcrypt.compare(password, user.password);
      // if (!isPasswordValid) {
      //   throw new Error('Email ou password incorrect');
      // }

      return user;
    } catch (error) {
      logger.error(`Erreur lors de la validation des credentials: ${error.message}`);
      throw error;
    }
  }
}
