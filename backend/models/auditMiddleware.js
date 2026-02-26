import AuditLog from '../models/AuditLogModel.js';
import logger from '../config/logger.js';

/**
 * Audit Middleware
 * Usage: router.delete('/course/:id', audit('DELETE_COURSE', 'Course'), deleteCourse);
 */
export const audit = (action, resourceType) => {
  return async (req, res, next) => {
    // Production-safe: Listen for the finish event instead of overriding methods
    res.on('finish', () => {
      // Fire and forget audit log (don't block response)
      AuditLog.create({
        user: req.user?._id,
        organizationId: req.user?.organizationId,
        action: action,
        resource: resourceType,
        resourceId: req.params.id || req.body._id,
        // Be careful logging body in production (PII/Passwords). 
        // Ideally, sanitize this before logging.
        details: { 
          method: req.method, 
          url: req.originalUrl,
          // Do not log req.body here to avoid PII leakage in logs
        }, 
        ipAddress: req.ip,
        userAgent: req.get('User-Agent'),
        status: res.statusCode >= 400 ? 'FAILURE' : 'SUCCESS'
      }).catch(err => logger.error('Audit Log DB Write Failed', { error: err.message }));
    });

    next();
  };
};