import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from 'crypto';
import { sendContactEmail, sendResetPasswordEmail, sendResetSuccessEmail } from "../../../core/mailer/emails.js";
import { cacheService, CACHE_KEYS } from '../../../core/config/redisClient.js';
import RefreshToken from '../models/RefreshTokenModel.js';
import AuditLog from '../models/AuditLogModel.js';
import { getSigningKey, hashToken } from '../../../core/config/jwtConfig.js';
import { setContextValue } from '../../../core/config/context.js';

// signup:
const signup = async(req, res) => {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
        throw new Error('Please fill all the inputs!');
    };

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) return res.status(400).send('User already exists!');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({ username, email: email.toLowerCase(), password: hashedPassword });

    try {

        await newUser.save();
        createToken(res, newUser._id);

        res.status(201).json({
            _id: newUser._id, 
            username: newUser.username,
            email: newUser.email, 
            isAdmin: newUser.isAdmin
        });

    } catch (error) {
        res.status(400);
        throw new Error('Invalid user data')
    }
};

// login:
const login = async(req, res) => {
    try {
        const {email, password} = req.body;
        const ip = req.ip;

        // 1. Check Brute Force Lockout
        const attempts = await cacheService.trackLoginAttempt(ip, email);
        if (attempts > 5) {
            return res.status(429).json({
                success: false,
                message: 'Too many login attempts. Account locked for 15 minutes.'
            });
        }

        // Populate Role to get the slug for the JWT
        const existingUser = await User.findOne({ email: email.toLowerCase() })
            .populate('role', 'slug');

        // Set Context for Logging
        if (existingUser) setContextValue('userId', existingUser._id);
        if (existingUser?.organizationId) setContextValue('organizationId', existingUser.organizationId);

        if (existingUser) {
            const isPasswordValid = await bcrypt.compare(password, existingUser.password);

            if (isPasswordValid) {
                // 2. Generate Access Token with Key Rotation
                const { kid, secret } = getSigningKey();
                const accessToken = jwt.sign({
                    userId: existingUser._id,
                    roleSlug: existingUser.role.slug,
                    organizationId: existingUser.organizationId,
                    tokenVersion: existingUser.tokenVersion,
                    permVer: existingUser.permissionsVersion
                }, secret, { expiresIn: '15m', header: { kid } });

                // 3. Generate Refresh Token (Long-lived: 7d) & Store Family
                const family = crypto.randomBytes(24).toString('hex');
                const refreshTokenString = crypto.randomBytes(40).toString('hex');
                const refreshTokenHash = hashToken(refreshTokenString);
                
                await RefreshToken.create({
                    user: existingUser._id,
                    tokenHash: refreshTokenHash, // Hashed!
                    family: family,
                    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                    createdByIp: ip,
                    userAgent: req.get('User-Agent')
                });

                // Production Cookie Strategy
                const isProd = process.env.NODE_ENV === 'production';
                const cookieOptions = {
                    httpOnly: true,
                    secure: isProd, // Must be true in prod
                    sameSite: 'strict', // Protects against CSRF
                    // domain: '.yourdomain.com', // Enable if API is on api.domain.com and App on app.domain.com
                };

                // 4. Set Cookies
                // Access Token
                res.cookie('jwt', accessToken, { 
                    ...cookieOptions,
                    maxAge: 15 * 60 * 1000 
                });

                // Refresh Token
                res.cookie('refresh_token', refreshTokenString, {
                    ...cookieOptions,
                    path: '/api/users/refresh', // Path scoped for security
                    maxAge: 7 * 24 * 60 * 60 * 1000
                });

                // CSRF Token (Readable by client)
                const csrfToken = crypto.randomBytes(16).toString('hex');
                res.cookie('XSRF-TOKEN', csrfToken, {
                    secure: isProd,
                    sameSite: 'strict'
                });

                // Audit Log
                AuditLog.create({
                    user: existingUser._id,
                    action: 'LOGIN_SUCCESS',
                    resource: 'User',
                    resourceId: existingUser._id,
                    ipAddress: ip,
                    userAgent: req.get('User-Agent')
                });

                res.status(201).json({
                    _id: existingUser._id, 
                    username: existingUser.username,
                    email: existingUser.email, 
                    role: existingUser.role.slug
                });

                return;
            }
        }
        
        // If we reach here, either user doesn't exist or password is invalid
        res.status(401).json({
            success: false,
            message: 'Invalid credentials'
        });
        
    } catch (error) {
        console.error('Error in login:', error);
        res.status(500).json({
            success: false,
            message: 'Login failed. Please try again later.'
        });
    }
};

// Refresh Token Rotation Strategy
const refreshToken = async (req, res) => {
    const incomingRefreshToken = req.cookies.refresh_token;

    if (!incomingRefreshToken) {
        return res.status(401).json({ message: 'Refresh token required' });
    }

    try {
        // Hash incoming token to find in DB
        const incomingHash = hashToken(incomingRefreshToken);
        const tokenDoc = await RefreshToken.findOne({ tokenHash: incomingHash });

        // 1. Reuse Detection (Theft)
        if (!tokenDoc) {
            // If we can't find the token, but the cookie was sent, it might be a reused token from a compromised family.
            // In a real implementation, you'd store "used" tokens for a short window to detect this explicitly.
            // For now, we assume invalid.
            res.clearCookie('jwt');
            res.clearCookie('refresh_token');
            return res.status(403).json({ message: 'Invalid refresh token (Reuse detected)' });
        }

        // 2. Check Revocation/Expiration
        if (tokenDoc.isRevoked || RefreshToken.verifyExpiration(tokenDoc)) {
            return res.status(403).json({ message: 'Refresh token expired or revoked' });
        }

        // 3. Rotate: Invalidate old, Issue new
        tokenDoc.isRevoked = true;
        await tokenDoc.save();

        const user = await User.findById(tokenDoc.user).populate('role', 'slug');
        
        // Issue new Access Token
        const { kid, secret } = getSigningKey();
        const newAccessToken = jwt.sign({
            userId: user._id,
            roleSlug: user.role.slug,
            organizationId: user.organizationId,
            tokenVersion: user.tokenVersion,
            permVer: user.permissionsVersion
        }, secret, { expiresIn: '15m', header: { kid } });

        // Issue new Refresh Token (Same Family)
        const newRefreshTokenString = crypto.randomBytes(40).toString('hex');
        const newRefreshTokenHash = hashToken(newRefreshTokenString);

        await RefreshToken.create({
            user: user._id,
            tokenHash: newRefreshTokenHash,
            family: tokenDoc.family,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            createdByIp: req.ip
        });

        // Send Cookies
        res.cookie('jwt', newAccessToken, { httpOnly: true, secure: true, sameSite: 'strict', maxAge: 15 * 60 * 1000 });
        res.cookie('refresh_token', newRefreshTokenString, { httpOnly: true, secure: true, sameSite: 'strict', path: '/api/users/refresh', maxAge: 7 * 24 * 60 * 60 * 1000 });

        res.json({ success: true });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during refresh' });
    }
};

// logout:
const logout = async(req, res) => {
    try {
        // Invalidate Refresh Token if possible (optional, requires finding it)
        res.cookie('jwt', '', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Strict',
            expires: new Date(0),
        });

        res.cookie('refresh_token', '', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Strict',
            expires: new Date(0),
        });

        res.status(200).json({
            message: 'Logged out successfully'
        });
    } catch (error) {
        console.error('Error in logout:', error);
        res.status(500).json({
            success: false,
            message: 'Logout failed. Please try again later.'
        });
    }
};

// forgot pswrd
const forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        };
 
        // Generate reset token
        const resetToken = crypto.randomBytes(20).toString('hex');
        const resetTokenExpiresAt = Date.now() + 1 * 60 * 60 * 1000; // 1 hour

        user.resetPasswordToken = resetToken;
        user.resetPasswordExpiresAt = resetTokenExpiresAt;

        await user.save();

        // send email
        await sendResetPasswordEmail(
            user.email, 
            `${process.env.CLIENT_URL}/reset-password/${resetToken}`
        );
        

        res.status(200).json({
            success: true,
            message: 'Password reset link sent to your email'
        });

    } catch (error) {
        console.log('Error in forgotPassword', error);
        res.status(400).json({
            success: false,
            message: error.message
        });
    };
};

// reset pswrd
const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        console.log('Token:', token);
        console.log('Password:', password);

        if (!password) {
            return res.status(400).json({
                success: false,
                message: 'Password is required'
            });
        }

        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpiresAt: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Invalid or expired reset token'
            });
        }

        // Update password
        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpiresAt = undefined;

        await user.save();  // Await the save operation

        await sendResetSuccessEmail(user.email);

        res.status(200).json({
            success: true,
            message: 'Password reset successful'
        });

    } catch (error) {
        console.log('Error in resetPassword', error);
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// update user infos
const updateUser = async(req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.username = req.body.username || user.username;
        user.email = req.body.email || user.email;

        if (req.body.password) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(req.body.password, salt);        
            user.password = hashedPassword;
        };

        const updateUser = await user.save();

        res.json({
            _id: updateUser._id,
            username: updateUser.username,
            email: updateUser.email,
            isAdmin: updateUser.isAdmin
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    };
};

// send us a message
const contact = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        
        if (user) {
            const { name, email, message } = req.body;
            
            // Validate inputs
            if (!name || !email || !message) {
                return res.status(400).json({
                    success: false,
                    message: 'Please provide name, email and message'
                });
            }
            
            // Send the contact email
            await sendContactEmail(name, email, message);
            
            return res.status(200).json({
                success: true,
                message: 'Contact email sent successfully'
            });
        } else {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized'
            });
        }
    } catch (error) {
        console.error('Contact form submission error:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to send contact email'
        });
    }
}

// get all users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({});
        res.status(200).json(users);
      } catch (error) {
        res.status(500).json({ message: "Error fetching users" });
      }
}

// delete user for admin
const deleteUser =  async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully", User: deletedUser });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// change the user status
const toggleAdmin =  async (req, res) => {
    const { userId } = req.params;
    const { isAdmin } = req.body;
  
    try {
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
  
      user.isAdmin = isAdmin;
      await user.save();
  
      res.status(200).json(user);
    } catch (err) {
      console.error('Error toggling admin status:', err);
      res.status(500).json({ message: 'Failed to update admin status' });
    }
  };

// Block user
const blockUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { isBlocked } = req.body;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can block/unblock users'
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Prevent admin from blocking themselves
    if (userId === req.user._id.toString() && isBlocked) {
      return res.status(400).json({
        success: false,
        message: 'You cannot block yourself'
      });
    }

    user.isBlocked = isBlocked;
    await user.save();

    res.status(200).json({
      success: true,
      message: isBlocked ? 'User blocked successfully' : 'User unblocked successfully',
      data: user
    });
  } catch (err) {
    console.error('Error blocking/unblocking user:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to update user block status'
    });
  }
};


export {
    toggleAdmin,
    getAllUsers,
    deleteUser,
    blockUser,
    signup,
    login,
    refreshToken,
    logout,
    forgotPassword,
    resetPassword,
    updateUser,
    contact,
}