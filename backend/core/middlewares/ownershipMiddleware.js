import mongoose from 'mongoose';
import logger from '../utils/logger.js';

/**
 * Middleware to enforce resource ownership.
 * Allows 'admin' users to bypass the check.
 *
 * @param {mongoose.Model} Model - The Mongoose model to query (e.g., Course).
 * @param {string} [ownerField='createdBy'] - The field in the document that references the owner (e.g., 'instructor', 'user').
 * @returns {Function} Express middleware.
 */
export const checkOwnership = (Model, ownerField = 'createdBy') => {
  return async (req, res, next) => {
    try {
      // 1. Admin Bypass: Admins have full access
      if (req.user && req.user.role === 'admin') {
        return next();
      }

      const resourceId = req.params.id;

      // 2. Validate ID format
      if (!mongoose.Types.ObjectId.isValid(resourceId)) {
        return res.status(400).json({ success: false, message: 'Invalid resource ID format' });
      }

      // 3. Fetch Resource (Projection only for efficiency)
      // Note: softDeletePlugin automatically filters out deleted documents via findById
      const resource = await Model.findById(resourceId).select(ownerField);

      if (!resource) {
        return res.status(404).json({ success: false, message: 'Resource not found' });
      }

      // 4. Verify Ownership
      const ownerId = resource[ownerField];

      if (!ownerId || ownerId.toString() !== req.user._id.toString()) {
        logger.warn(`Ownership check failed. User: ${req.user._id}, Resource: ${resourceId}`);
        return res.status(403).json({
          success: false,
          message: 'Access denied: You are not the owner of this resource'
        });
      }

      next();
    } catch (error) {
      logger.error(`Ownership Middleware Error: ${error.message}`);
      return res.status(500).json({ success: false, message: 'Server error during authorization' });
    }
  };
};