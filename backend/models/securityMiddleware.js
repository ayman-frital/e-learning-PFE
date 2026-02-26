import helmet from 'helmet';
import { cacheService, CACHE_KEYS } from '../config/redisClient.js';
import crypto from 'crypto';

// 1. Nonce Generation Middleware (Must run before Helmet)
export const generateNonce = (req, res, next) => {
  res.locals.nonce = crypto.randomBytes(16).toString('base64');
  next();
};

// 2. Helmet Configuration (Hardened CSP)
export const securityHeaders = (req, res, next) => {
  return helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        // SOC2 Requirement: Remove 'unsafe-inline'
        scriptSrc: ["'self'", (req, res) => `'nonce-${res.locals.nonce}'`],
        styleSrc: ["'self'", "'unsafe-inline'"], // Often needed for UI libs, can be hardened further
        imgSrc: ["'self'", "data:", "https:"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },
    crossOriginResourcePolicy: { policy: "cross-origin" },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
    frameguard: { action: 'deny' }, // Prevent Clickjacking
    noSniff: true,
  })(req, res, next);
};

// 3. Global API Rate Limiter (Redis-based)
export const globalRateLimiter = async (req, res, next) => {
  const ip = req.ip;
  const key = CACHE_KEYS.RATE_LIMIT_GLOBAL(ip);
  const LIMIT = 1000; // 1000 requests
  const WINDOW = 60 * 15; // per 15 minutes

  try {
    const isRateLimited = await cacheService.checkRateLimit(key, LIMIT, WINDOW);
    if (isRateLimited) {
      return res.status(429).json({ 
        message: 'Too many requests from this IP, please try again later.' 
      });
    }
    next();
  } catch (error) {
    console.error('Rate Limit Error:', error);
    next(); // Fail open to avoid blocking legit traffic on Redis error
  }
};

// 3. Advanced CSRF Protection
export const csrfProtection = (req, res, next) => {
  // Skip for GET/HEAD/OPTIONS
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();

  // 3a. Origin Verification (Defense in Depth)
  // Prevents attacks from malicious subdomains or loose CORS configs
  const origin = req.get('Origin');
  const referer = req.get('Referer');
  const allowedDomains = [process.env.CLIENT_URL]; // e.g., https://app.m2i.com

  if (origin && !allowedDomains.includes(origin)) {
    return res.status(403).json({ message: 'CSRF: Origin mismatch' });
  }
  
  // 3b. Double Submit Cookie Check
  const csrfHeader = req.headers['x-xsrf-token'];
  const csrfCookie = req.cookies['XSRF-TOKEN'];

  if (!csrfHeader || !csrfCookie || csrfHeader !== csrfCookie) {
    return res.status(403).json({ message: 'Invalid CSRF Token' });
  }
  
  next();
};