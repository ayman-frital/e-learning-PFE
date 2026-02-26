import jwt from 'jsonwebtoken';
import User from '../../modules/users/models/userModel.js';
import { getVerificationKey } from '../config/jwtConfig.js';

const authMiddleware = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 1. Get token from header
      token = req.headers.authorization.split(' ')[1];

      // 2. Decode header to find Key ID (kid) for key rotation support
      const decodedHeader = jwt.decode(token, { complete: true });

      if (!decodedHeader || !decodedHeader.header) {
        return res.status(401).json({ success: false, message: 'Not authorized, invalid token structure' });
      }

      const kid = decodedHeader.header.kid;
      const secret = getVerificationKey(kid);

      // 3. Verify token signature
      const decoded = jwt.verify(token, secret);

      // 4. Fetch User
      // Note: softDeletePlugin automatically filters out deleted users (deletedAt != null)
      // We explicitly exclude the password field for security
      const user = await User.findById(decoded.userId).select('-password');

      // 5. Check if user exists (handles soft deletes and invalid IDs)
      if (!user) {
        return res.status(401).json({ success: false, message: 'Not authorized, user not found' });
      }

      // 6. Check if user is blocked
      if (user.isBlocked) {
        return res.status(403).json({ success: false, message: 'Access denied, account is blocked' });
      }

      // 7. Attach user to request object
      req.user = user;
      next();
    } catch (error) {
      console.error('Auth Middleware Error:', error.message);
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ success: false, message: 'Not authorized, token expired' });
      }
      return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  } else {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }
};

export default authMiddleware;