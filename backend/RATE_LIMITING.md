# Rate Limiting Configuration

## Overview
Global rate limiting has been implemented using `express-rate-limit` to protect the API against abuse and DDoS attacks.

## Installation
```bash
npm install express-rate-limit
```

## Rate Limiters Implemented

### 1. **Global Limiter** (`globalLimiter`)
- **Window**: 15 minutes
- **Max Requests**: 100 requests per IP
- **Applies To**: All API routes globally
- **Purpose**: Protection against general API abuse
- **Response Code**: 429 (Too Many Requests)

### 2. **Auth Limiter** (`authLimiter`)
- **Window**: 15 minutes
- **Max Requests**: 5 requests per IP
- **Applies To**: 
  - POST `/api/users` (signup)
  - POST `/api/users/login` (login)
  - POST `/api/users/forgot-password`
  - POST `/api/users/reset-password/:token`
- **Purpose**: Protection against brute force attacks on authentication endpoints
- **Response Code**: 429 (Too Many Requests)

### 3. **Strict Limiter** (`strictLimiter`)
- **Window**: 15 minutes
- **Max Requests**: 30 requests per IP
- **Applies To**: POST, PUT, DELETE requests only
- **Applies Globally**: All `/api/*` routes
- **Purpose**: Protection against data manipulation abuse
- **Response Code**: 429 (Too Many Requests)

### 4. **Upload Limiter** (`uploadLimiter`)
- **Window**: 1 hour
- **Max Requests**: 10 file uploads per IP
- **Applies To**: POST `/api/upload-icon`
- **Purpose**: Protection against file upload abuse and storage exhaustion
- **Response Code**: 429 (Too Many Requests)

## Features

✅ **Configurable Limits**: Easy to adjust limits in `middlewares/rateLimiter.js`

✅ **Standard HTTP Headers**: Returns rate limit info in `RateLimit-*` headers
- `RateLimit-Limit`: Total requests allowed
- `RateLimit-Remaining`: Requests remaining
- `RateLimit-Reset`: Time when the rate limit resets

✅ **Custom Error Responses**: JSON format with retry information
```json
{
  "success": false,
  "message": "Too many requests, please try again later.",
  "retryAfter": 1234567890
}
```

✅ **Smart Exclusions**: Rate limiter skips rate limiting for static files:
- `/uploads/*`
- `/images/*`
- `/icons/*`

✅ **Thread-Safe**: Different limiters for different endpoint types prevent legitimate users from being blocked by other operations

## Configuration

To modify rate limiting settings, edit `backend/middlewares/rateLimiter.js`:

```javascript
// Example: Increase auth limiter to 10 attempts per 15 minutes
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10, // Changed from 5
  // ... rest of config
});
```

## Usage in Routes

### Global Application (in `server.js`)
```javascript
// Applied to all requests
app.use(globalLimiter);

// Applied to all POST, PUT, DELETE requests
app.use('/api/users', strictLimiter, userRoutes);
```

### Route-Level Application (in `userRoutes.js`)
```javascript
// Stricter limit for authentication
router.post('/login', authLimiter, loginValidators, handleValidationErrors, login);
```

### Endpoint-Level Application (in `server.js`)
```javascript
// Extra limit for file uploads
app.post("/api/upload-icon", uploadLimiter, upload.single("icon"), (req, res) => {
  // ...
});
```

## Response Examples

### Success (Within Limits)
```
Status: 200
RateLimit-Limit: 100
RateLimit-Remaining: 95
RateLimit-Reset: 1708254600
```

### Rate Limit Exceeded
```
Status: 429
{
  "success": false,
  "message": "Too many authentication attempts, please try again later.",
  "retryAfter": 1708254600
}
```

## Best Practices

1. **Inform Users**: Display rate limit errors to UI users with appropriate messaging
2. **Monitor**: Keep logs of rate limit hits to detect attack patterns
3. **Adjust as Needed**: Monitor metrics and adjust limits based on legitimate usage patterns
4. **Use Reverse Proxy**: Consider using a reverse proxy (nginx, Cloudflare) with additional rate limiting
5. **IP Whitelisting**: For trusted services, consider skipping rate limits if needed

## Testing Rate Limits

### Using cURL to test login attempts:
```bash
# First 5 requests succeed
for i in {1..5}; do curl -X POST http://localhost:5000/api/users/login; done

# 6th request gets rate limited
curl -X POST http://localhost:5000/api/users/login
# Response: 429 Too Many Requests
```

## Future Enhancements

- [ ] Redis-backed store for distributed rate limiting across multiple servers
- [ ] User-based rate limiting (after authentication)
- [ ] Dynamic rate limiting based on user tier
- [ ] Analytics dashboard for rate limit events
- [ ] Webhook notifications for suspicious patterns

## Related Files
- `backend/middlewares/rateLimiter.js` - Limiter configurations
- `backend/api/server.js` - Global middleware application
- `backend/routes/userRoutes.js` - Auth endpoint limiters
