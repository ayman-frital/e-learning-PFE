import { validationResult } from 'express-validator';

/**
 * Middleware pour gérer les erreurs de validation
 * Retourne les erreurs en format JSON standardisé
 */
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    // Formater les erreurs
    const formattedErrors = errors.array().map(error => ({
      field: error.param,
      message: error.msg,
      value: error.value
    }));

    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: formattedErrors
    });
  }

  next();
};

/**
 * Middleware pour valider MongoDB ObjectIds dans les paramètres
 */
export const validateMongoId = (paramName) => {
  return (req, res, next) => {
    const id = req.params[paramName];
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: `Invalid ${paramName} format`
      });
    }
    next();
  };
};

/**
 * Middleware pour sanitizer les réponses et prévenir les erreurs sensibles
 */
export const sanitizeResponse = (err, req, res, next) => {
  // Ne pas exposer les détails des erreurs en production
  if (process.env.NODE_ENV === 'production') {
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }

  // En développement, montrer les détails
  return res.status(500).json({
    success: false,
    message: err.message || 'Internal server error',
    error: err
  });
};
