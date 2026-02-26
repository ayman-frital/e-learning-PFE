import crypto from 'crypto';

// In production, these should be loaded from a secure vault (AWS Secrets Manager, HashiCorp Vault)
// We simulate a key store here.
const KEYS = {
  'kid-1': process.env.JWT_SECRET || 'fallback-secret-1-do-not-use-in-prod',
  'kid-2': process.env.JWT_SECRET_ROTATION || 'fallback-secret-2-do-not-use-in-prod'
};

// The key currently used for signing new tokens
export const CURRENT_SIGNING_KEY_ID = 'kid-1';

export const getSigningKey = () => {
  return {
    kid: CURRENT_SIGNING_KEY_ID,
    secret: KEYS[CURRENT_SIGNING_KEY_ID]
  };
};

export const getVerificationKey = (kid) => {
  // If no kid provided (legacy tokens), try the current key or a default
  if (!kid) return KEYS[CURRENT_SIGNING_KEY_ID];
  return KEYS[kid];
};

/**
 * Securely hash a refresh token using SHA-256
 * We do NOT use bcrypt for tokens because it's too slow for high-throughput API checks.
 * SHA-256 is fast and secure enough for high-entropy random strings.
 */
export const hashToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};