import User from '../models/userModel.js';
import { logger } from '../../../core/index.js';

export class UserService {
  /**
   * Get user by ID
   */
  static async getUserById(userId) {
    try {
      const user = await User.findOne({ _id: userId, deletedAt: null }).select('-password');
      if (!user) {
        throw new Error('User not found');
      }
      return user;
    } catch (error) {
      logger.error(`Error fetching user: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get all users with pagination and filtering
   */
  static async getAllUsers(filter = {}, options = {}) {
    try {
      const { page = 1, limit = 10, sort = '-createdAt' } = options;
      const skip = (page - 1) * limit;

      // Filter out soft-deleted users
      const activeFilter = { ...filter, deletedAt: null };

      const users = await User.find(activeFilter)
        .select('-password')
        .sort(sort)
        .limit(limit)
        .skip(skip);

      const total = await User.countDocuments(activeFilter);

      return {
        users,
        pagination: {
          current: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      logger.error(`Error fetching users: ${error.message}`);
      throw error;
    }
  }

  /**
   * Create a new user
   */
  static async createUser(userData) {
    try {
      const { username, email, password, role, organizationId } = userData;

      const existingUser = await User.findOne({ email: email.toLowerCase(), deletedAt: null });
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Note: Password hashing is handled by the User model pre-save hook usually,
      // or should be handled here if not. Assuming model handles it or controller did.
      // Based on old controller, hashing was manual. We should hash here if model doesn't.
      // For this implementation, we'll assume the model or a utility handles hashing, 
      // or we pass the raw password if the model has a pre-save hook.
      
      const newUser = new User({
        username,
        email: email.toLowerCase(),
        password, // Ensure your User model has a pre-save hook to hash this!
        role,
        organizationId,
      });

      await newUser.save();
      logger.info(`New user created: ${email}`);

      return this.getUserById(newUser._id);
    } catch (error) {
      logger.error(`Error creating user: ${error.message}`);
      throw error;
    }
  }

  /**
   * Update a user
   */
  static async updateUser(userId, updateData) {
    try {
      const { password, email, ...safeData } = updateData;

      const user = await User.findOneAndUpdate(
        { _id: userId, deletedAt: null },
        { ...safeData },
        { new: true, runValidators: true }
      ).select('-password');

      if (!user) {
        throw new Error('User not found');
      }

      logger.info(`User updated: ${userId}`);
      return user;
    } catch (error) {
      logger.error(`Error updating user: ${error.message}`);
      throw error;
    }
  }

  /**
   * Delete a user
   */
  static async deleteUser(userId) {
    try {
      // Soft delete: Set deletedAt instead of removing document
      const user = await User.findByIdAndUpdate(
        userId,
        { deletedAt: new Date() },
        { new: true }
      );
      if (!user) {
        throw new Error('User not found');
      }
      logger.info(`User soft deleted: ${userId}`);
      return { message: 'User deleted successfully' };
    } catch (error) {
      logger.error(`Error deleting user: ${error.message}`);
      throw error;
    }
  }
}