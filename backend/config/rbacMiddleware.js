import redisClient, { CACHE_KEYS, TTL } from '../config/redisClient.js';
import Role from '../models/RoleModel.js'; // Assuming you have this model

export const checkPermission = (requiredPermission) => {
  return async (req, res, next) => {
    try {
      if (!req.user || !req.user.roleSlug) {
        return res.status(403).json({ message: 'Access denied: No role assigned' });
      }

      const { roleSlug } = req.user;

      // Super Admin Bypass
      if (roleSlug === 'super-admin') return next();

      // 1. Check Redis for Role Permissions
      const cacheKey = CACHE_KEYS.ROLE_PERMS(roleSlug);
      let permissions = await redisClient.sMembers(cacheKey);

      // Cache Miss: Load from DB
      if (permissions.length === 0) {
        const role = await Role.findOne({ slug: roleSlug }).populate('permissions');
        
        if (!role) {
          return res.status(403).json({ message: 'Role configuration error' });
        }

        permissions = role.permissions.map(p => p.slug);
        
        if (permissions.length > 0) {
          await redisClient.sAdd(cacheKey, permissions);
          await redisClient.expire(cacheKey, TTL.ROLE_PERMS);
        }
      }

      // 2. Verify Permission
      if (permissions.includes(requiredPermission)) {
        return next();
      }

      return res.status(403).json({ 
        message: `Access denied. Requires permission: ${requiredPermission}` 
      });

    } catch (error) {
      console.error('RBAC Error:', error);
      res.status(500).json({ message: 'Authorization server error' });
    }
  };
};