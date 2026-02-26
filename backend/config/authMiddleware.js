import jwt from 'jsonwebtoken';
import redisClient, { CACHE_KEYS, TTL } from '../config/redisClient.js';
import User from '../models/userModel.js';
import { getVerificationKey } from './jwtConfig.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.cookies.jwt) {
    token = req.cookies.jwt;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }

  try {
    // 1. Decode header to find Key ID (kid)
    const decodedHeader = jwt.decode(token, { complete: true });
    if (!decodedHeader) throw new Error('Invalid token structure');

    const kid = decodedHeader.header.kid;
    const secret = getVerificationKey(kid);

    // 2. Verify Signature with correct key
    const decoded = jwt.verify(token, secret);

    // 3. Check Redis for User Metadata (Stateful check for revocation)
    const userMetaKey = CACHE_KEYS.USER_META(decoded.userId);
    let userMeta = await redisClient.hGetAll(userMetaKey);

    // Cache Miss: Fetch from DB and populate Redis
    if (!userMeta || Object.keys(userMeta).length === 0) {
      const user = await User.findById(decoded.userId).select('tokenVersion permissionsVersion isBlocked role organizationId').lean();
      
      if (!user) {
        return res.status(401).json({ message: 'User no longer exists' });
      }

      userMeta = {
        tokenVersion: user.tokenVersion.toString(),
        permissionsVersion: user.permissionsVersion.toString(),
        isBlocked: user.isBlocked.toString(),
        // We don't cache role/org here as they are in JWT, 
        // but we check block status and versions.
      };

      await redisClient.hSet(userMetaKey, userMeta);
      await redisClient.expire(userMetaKey, TTL.USER_META);
    }

    // 3. Security Checks
    if (userMeta.isBlocked === 'true') {
      return res.status(403).json({ message: 'Account is blocked' });
    }

    if (parseInt(userMeta.tokenVersion) !== decoded.tokenVersion) {
      return res.status(401).json({ message: 'Token revoked. Please login again.' });
    }

    // 4. Permission Version Check (Force Refresh if permissions changed)
    if (parseInt(userMeta.permissionsVersion) !== decoded.permVer) {
        return res.status(401).json({ message: 'Permissions changed, please refresh token', code: 'TOKEN_STALE' });
    }

    // 5. Hydrate Request User (From JWT + Redis, NO DB CALL)
    req.user = {
      _id: decoded.userId,
      roleSlug: decoded.roleSlug,
      organizationId: decoded.organizationId,
      permissionsVersion: parseInt(userMeta.permissionsVersion) // Use current version from Redis
    };

    next();
  } catch (error) {
    console.error('Auth Middleware Error:', error);
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};