import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

/**
 * Middleware d'authentification JWT
 * Vérifie que l'utilisateur a un token JWT valide
 * Retourne 401 si pas de token ou token invalide
 */
export const authenticate = async (req, res, next) => {
  try {
    // Essayer de récupérer le token du cookie
    let token = req.cookies?.jwt;

    // Sinon, essayer depuis l'header Authorization
    if (!token && req.headers.authorization) {
      const authHeader = req.headers.authorization;
      if (authHeader.startsWith('Bearer ')) {
        token = authHeader.slice(7);
      }
    }

    // Si pas de token trouvé
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required - No token provided'
      });
    }

    // Vérifier et décoder le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Charger l'utilisateur depuis la base de données
    const user = await User.findById(decoded.userId).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Attacher l'utilisateur à la requête
    req.user = user;
    next();

  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired - Please login again'
      });
    }

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Authentication error'
    });
  }
};

/**
 * Middleware d'autorisation Admin
 * Nécessite authenticate en avant
 * Retourne 403 si l'utilisateur n'est pas admin
 */
export const requireAdmin = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Access denied - Admin role required'
      });
    }

    next();

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Authorization error'
    });
  }
};

/**
 * Middleware d'autorisation User
 * Nécessite authenticate en avant
 * Accepte tous les utilisateurs authentifiés
 */
export const requireUser = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    next();

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Authorization error'
    });
  }
};

/**
 * Middleware pour ressource ownership
 * Vérifie que l'utilisateur est propriétaire de la ressource ou admin
 * Usage: router.delete('/:postId', authenticate, checkResourceOwnership('Post'), deletePost)
 */
export const checkResourceOwnership = (resourceType) => {
  return async (req, res, next) => {
    try {
      // Les admins ont accès à tout
      if (req.user.isAdmin) {
        return next();
      }

      // Pour les posts
      if (resourceType === 'Post') {
        const Post = (await import('../models/PostModel.js')).default;
        const post = await Post.findById(req.params.id || req.params.postId);

        if (!post) {
          return res.status(404).json({
            success: false,
            message: 'Resource not found'
          });
        }

        if (post.user.toString() !== req.user._id.toString()) {
          return res.status(403).json({
            success: false,
            message: 'You do not have permission to access this resource'
          });
        }
      }

      // Pour les commentaires
      if (resourceType === 'Comment') {
        const Post = (await import('../models/PostModel.js')).default;
        const post = await Post.findById(req.params.id || req.params.postId);

        if (!post) {
          return res.status(404).json({
            success: false,
            message: 'Post not found'
          });
        }

        const comment = post.comments.find(
          c => c._id.toString() === (req.params.commentId || req.params.comment_id)
        );

        if (!comment) {
          return res.status(404).json({
            success: false,
            message: 'Comment not found'
          });
        }

        if (comment.user.toString() !== req.user._id.toString()) {
          return res.status(403).json({
            success: false,
            message: 'You do not have permission to modify this comment'
          });
        }
      }

      next();

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Authorization error'
      });
    }
  };
};

/**
 * Middleware optionnel - Authentication optionnelle
 * N'échoue pas si pas de token, mais charge l'utilisateur si présent
 */
export const optionalAuth = async (req, res, next) => {
  try {
    let token = req.cookies?.jwt;

    if (!token && req.headers.authorization) {
      const authHeader = req.headers.authorization;
      if (authHeader.startsWith('Bearer ')) {
        token = authHeader.slice(7);
      }
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId).select('-password');
        if (user) {
          req.user = user;
        }
      } catch (error) {
        // Ignorer les erreurs de token, continuer sans authentification
      }
    }

    next();

  } catch (error) {
    next(); // Continuer même en cas d'erreur
  }
};
