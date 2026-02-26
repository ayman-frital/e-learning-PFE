// core/index.js - Point d'entrée centralisé pour les utilitaires core

// Configuration
export { default as jwtConfig } from './config/jwtConfig.js';
export { default as context } from './config/context.js';

// Middlewares
export { default as authMiddleware } from './middlewares/authMiddleware.js';
export { default as orgMiddleware } from './middlewares/orgMiddleware.js';
export { default as rbacMiddleware } from './middlewares/rbacMiddleware.js';
export { authorizeRoles } from './middlewares/roleMiddleware.js';
export { checkOwnership } from './middlewares/ownershipMiddleware.js';

// Utilitaires
export { default as logger } from './utils/logger.js';
export { cacheService } from './utils/redisClient.js';

// Base de données
export { connectDB } from './database/db.js';
export { default as AuditLog } from './database/AuditLogModel.js';
export { default as RefreshToken } from './database/RefreshTokenModel.js';
