import { createClient } from 'redis';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';
import logger from './logger.js';

dotenv.config();

const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

// Circuit Breaker Configuration
const CB_CONFIG = {
  FAILURE_THRESHOLD: 5,
  RESET_TIMEOUT: 10000, // 10 seconds
  HALF_OPEN_RETRIES: 1
};

const CB_STATE = {
  CLOSED: 'CLOSED',     // Normal operation
  OPEN: 'OPEN',         // Failing, reject immediately
  HALF_OPEN: 'HALF_OPEN' // Testing recovery
};

let state = CB_STATE.CLOSED;
let failureCount = 0;
let nextAttempt = Date.now();

redisClient.on('error', (err) => {
  logger.error('Redis Client Error', { error: err.message });
  recordFailure();
});

redisClient.on('connect', () => {
  logger.info('✅ Redis Client Connected');
  resetCircuit();
});

await redisClient.connect();

function recordFailure() {
  failureCount++;
  if (state === CB_STATE.CLOSED && failureCount >= CB_CONFIG.FAILURE_THRESHOLD) {
    tripCircuit();
  }
}

function tripCircuit() {
  state = CB_STATE.OPEN;
  nextAttempt = Date.now() + CB_CONFIG.RESET_TIMEOUT;
  logger.warn('⚠️ Redis Circuit Breaker TRIPPED (OPEN). Requests will be skipped.');
}

function resetCircuit() {
  state = CB_STATE.CLOSED;
  failureCount = 0;
  logger.info('✅ Redis Circuit Breaker RESET (CLOSED).');
}

// Graceful degradation helper
const executeSafely = async (operation, fallbackValue = null) => {
  if (state === CB_STATE.OPEN) {
    if (Date.now() > nextAttempt) {
      state = CB_STATE.HALF_OPEN;
      logger.info('🔄 Redis Circuit Breaker HALF-OPEN. Testing connection...');
    } else {
      return fallbackValue;
    }
  }

  try {
    const result = await operation();
    if (state === CB_STATE.HALF_OPEN) {
      resetCircuit();
    }
    return result;
  } catch (error) {
    logger.error('Redis Operation Failed', { error: error.message });
    recordFailure();
    
    if (state === CB_STATE.HALF_OPEN) {
      tripCircuit(); // Failed the test, go back to OPEN
    }
    
    return fallbackValue;
  }
};

export const CACHE_KEYS = {
  USER_META: (userId) => `user:${userId}:meta`, // { tokenVersion, permissionsVersion, isBlocked, roleSlug }
  ROLE_PERMS: (roleSlug) => `role:${roleSlug}:perms`, // Set of permission slugs
  LOGIN_ATTEMPTS: (ip, email) => `login:attempts:${ip}:${email}`,
  RATE_LIMIT_GLOBAL: (ip) => `ratelimit:global:${ip}`,
};

export const TTL = {
  USER_META: 60 * 30, // 30 mins (Auto-refresh via events)
  ROLE_PERMS: 60 * 60 * 24, // 24 hours
  LOGIN_BLOCK: 60 * 15, // 15 mins lockout
};

// Event-Driven Invalidation Helpers
export const cacheService = {
  // Call this when Admin updates a Role's permissions
  invalidateRolePermissions: async (roleSlug) => {
    return executeSafely(async () => {
      console.log(`[Cache] Invalidating permissions for role: ${roleSlug}`);
      await redisClient.del(CACHE_KEYS.ROLE_PERMS(roleSlug));
    });
  },

  // Call this when Admin blocks user or forces logout
  invalidateUserSession: async (userId) => {
    return executeSafely(async () => {
      console.log(`[Cache] Invalidating session for user: ${userId}`);
      await redisClient.del(CACHE_KEYS.USER_META(userId));
    });
  },

  // True Sliding Window Rate Limiting (Sorted Sets)
  checkRateLimit: async (key, limit, windowSeconds) => {
    return executeSafely(async () => {
      const now = Date.now();
      const windowStart = now - (windowSeconds * 1000);
      const uniqueRequestID = uuidv4();

      const multi = redisClient.multi();
      // 1. Remove old requests outside the window
      multi.zRemRangeByScore(key, '-inf', windowStart);
      // 2. Add current request
      multi.zAdd(key, { score: now, value: uniqueRequestID });
      // 3. Count requests in window
      multi.zCard(key);
      // 4. Set expiry for cleanup
      multi.expire(key, windowSeconds + 1);

      const results = await multi.exec();
      const requestCount = results[2]; // Result of ZCARD

      return requestCount > limit;
    }, false); // Fail open (allow request) if Redis is down to prevent DoS of own service
  },

  // Brute Force Protection
  trackLoginAttempt: async (ip, email) => {
    return executeSafely(async () => {
      const key = CACHE_KEYS.LOGIN_ATTEMPTS(ip, email);
      const multi = redisClient.multi();
      multi.incr(key);
      multi.expire(key, TTL.LOGIN_BLOCK); 
      const [attempts] = await multi.exec();
      return attempts;
    }, 0);
  }
};

export default redisClient;