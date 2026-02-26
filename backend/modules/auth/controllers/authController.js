import User from '../../users/models/userModel.js';
import RefreshToken from '../../../core/database/RefreshTokenModel.js';
import AuditLog from '../../../core/database/AuditLogModel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { cacheService } from '../../../core/index.js';
import { getSigningKey, hashToken } from '../../../core/config/jwtConfig.js';
import { setContextValue } from '../../../core/config/context.js';
import { sendResetPasswordEmail, sendResetSuccessEmail } from '../../../core/mailer/emails.js';

export const signup = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Please fill all inputs' });
  }

  const userExists = await User.findOne({ email: email.toLowerCase(), deletedAt: null });
  if (userExists) return res.status(400).json({ message: 'User already exists' });

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = new User({ username, email: email.toLowerCase(), password: hashedPassword });

  try {
    await newUser.save();
    // Note: In a strict REST API, signup might just create the user. 
    // If you want auto-login, you would generate tokens here similar to login.
    res.status(201).json({
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
    });
  } catch (error) {
    res.status(400).json({ message: 'Invalid user data' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const ip = req.ip;

    const attempts = await cacheService.trackLoginAttempt(ip, email);
    if (attempts > 5) {
      return res.status(429).json({ success: false, message: 'Too many login attempts.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase(), deletedAt: null }).populate('role', 'slug');

    if (existingUser) setContextValue('userId', existingUser._id);

    if (existingUser && (await bcrypt.compare(password, existingUser.password))) {
      const { kid, secret } = getSigningKey();
      const accessToken = jwt.sign({
        userId: existingUser._id,
        roleSlug: existingUser.role?.slug,
        organizationId: existingUser.organizationId,
      }, secret, { expiresIn: '15m', header: { kid } });

      const family = crypto.randomBytes(24).toString('hex');
      const refreshTokenString = crypto.randomBytes(40).toString('hex');
      const refreshTokenHash = hashToken(refreshTokenString);

      await RefreshToken.create({
        user: existingUser._id,
        tokenHash: refreshTokenHash,
        family: family,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        createdByIp: ip,
        userAgent: req.get('User-Agent')
      });

      const isProd = process.env.NODE_ENV === 'production';
      res.cookie('jwt', accessToken, { httpOnly: true, secure: isProd, sameSite: 'strict', maxAge: 15 * 60 * 1000 });
      res.cookie('refresh_token', refreshTokenString, { httpOnly: true, secure: isProd, sameSite: 'strict', path: '/api/auth/refresh', maxAge: 7 * 24 * 60 * 60 * 1000 });

      await AuditLog.create({
        user: existingUser._id,
        action: 'LOGIN_SUCCESS',
        resource: 'User',
        resourceId: existingUser._id,
        ipAddress: ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        _id: existingUser._id,
        username: existingUser.username,
        email: existingUser.email,
        role: existingUser.role?.slug
      });
    }

    res.status(401).json({ success: false, message: 'Invalid credentials' });
  } catch (error) {
    console.error('Error in login:', error);
    res.status(500).json({ success: false, message: 'Login failed' });
  }
};

export const refreshToken = async (req, res) => {
  const incomingRefreshToken = req.cookies.refresh_token;
  if (!incomingRefreshToken) return res.status(401).json({ message: 'Refresh token required' });

  try {
    const incomingHash = hashToken(incomingRefreshToken);
    const tokenDoc = await RefreshToken.findOne({ tokenHash: incomingHash });

    if (!tokenDoc || tokenDoc.isRevoked) {
      res.clearCookie('jwt');
      res.clearCookie('refresh_token');
      return res.status(403).json({ message: 'Invalid refresh token' });
    }

    tokenDoc.isRevoked = true;
    await tokenDoc.save();

    const user = await User.findOne({ _id: tokenDoc.user, deletedAt: null }).populate('role', 'slug');
    const { kid, secret } = getSigningKey();
    const newAccessToken = jwt.sign({
      userId: user._id,
      roleSlug: user.role?.slug,
    }, secret, { expiresIn: '15m', header: { kid } });

    const newRefreshTokenString = crypto.randomBytes(40).toString('hex');
    const newRefreshTokenHash = hashToken(newRefreshTokenString);

    await RefreshToken.create({
      user: user._id,
      tokenHash: newRefreshTokenHash,
      family: tokenDoc.family,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      createdByIp: req.ip
    });

    res.cookie('jwt', newAccessToken, { httpOnly: true, secure: true, sameSite: 'strict', maxAge: 15 * 60 * 1000 });
    res.cookie('refresh_token', newRefreshTokenString, { httpOnly: true, secure: true, sameSite: 'strict', path: '/api/auth/refresh', maxAge: 7 * 24 * 60 * 60 * 1000 });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const logout = async (req, res) => {
  res.cookie('jwt', '', { maxAge: 0 });
  res.cookie('refresh_token', '', { maxAge: 0 });
  res.status(200).json({ message: 'Logged out successfully' });
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email, deletedAt: null });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpiresAt = Date.now() + 3600000;
    await user.save();

    await sendResetPasswordEmail(user.email, `${process.env.CLIENT_URL}/reset-password/${resetToken}`);
    res.status(200).json({ success: true, message: 'Email sent' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpiresAt: { $gt: Date.now() },
      deletedAt: null
    });

    if (!user) return res.status(400).json({ success: false, message: 'Invalid token' });

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiresAt = undefined;
    await user.save();

    await sendResetSuccessEmail(user.email);
    res.status(200).json({ success: true, message: 'Password reset successful' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};