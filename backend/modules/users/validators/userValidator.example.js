/**
 * Exemple: modules/users/validators/userValidator.js
 * Pattern de Validateur pour la validation des données
 */

import Joi from 'joi';  // Assurez-vous que joi est installé

/**
 * Schéma de validation pour la création d'utilisateur
 */
export const createUserSchema = Joi.object({
  username: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .required()
    .messages({
      'string.min': 'Le nom d\'utilisateur doit avoir au moins 3 caractères',
      'string.max': 'Le nom d\'utilisateur doit avoir au maximum 30 caractères',
      'string.required': 'Le nom d\'utilisateur est requis',
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Veuillez fournir un email valide',
      'string.required': 'L\'email est requis',
    }),

  password: Joi.string()
    .min(6)
    .required()
    .messages({
      'string.min': 'Le mot de passe doit avoir au moins 6 caractères',
      'string.required': 'Le mot de passe est requis',
    }),

  role: Joi.string()
    .optional()
    .messages({
      'string.base': 'Le rôle doit être une chaîne',
    }),

  organizationId: Joi.string()
    .optional()
    .messages({
      'string.base': 'L\'ID d\'organisation doit être une chaîne',
    }),
});

/**
 * Schéma de validation pour la mise à jour d'utilisateur
 */
export const updateUserSchema = Joi.object({
  username: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .optional(),

  email: Joi.string()
    .email()
    .optional(),

  // Note: Ne pas permettre la mise à jour du password ici
  // Utiliser un endpoint séparé pour les changements de password
});

/**
 * Schéma de validation pour le changement de password
 */
export const changePasswordSchema = Joi.object({
  oldPassword: Joi.string()
    .required()
    .messages({
      'string.required': 'L\'ancien mot de passe est requis',
    }),

  newPassword: Joi.string()
    .min(6)
    .required()
    .messages({
      'string.min': 'Le nouveau mot de passe doit avoir au moins 6 caractères',
      'string.required': 'Le nouveau mot de passe est requis',
    }),

  confirmPassword: Joi.string()
    .valid(Joi.ref('newPassword'))
    .required()
    .messages({
      'any.only': 'La confirmation du mot de passe ne correspond pas',
      'string.required': 'La confirmation du mot de passe est requise',
    }),
});

/**
 * Fonction utilitaire pour valider les données
 * @param schema - Schéma Joi à utiliser
 * @param data - Data à valider
 * @returns Object avec { error, value }
 */
export const validateData = (schema, data) => {
  return schema.validate(data, {
    abortEarly: false,
    stripUnknown: true,
  });
};

/**
 * Middleware Express pour valider les données
 * Utilisation: router.post('/users', validateRequest(createUserSchema), createUser)
 */
export const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errorMessages = error.details.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));

      return res.status(400).json({
        success: false,
        error: 'Erreur de validation',
        details: errorMessages,
      });
    }

    // Remplacer req.body par les données validées et nettoyées
    req.body = value;
    next();
  };
};

/**
 * Validateurs pour les paramètres ID (utilisation: router.get('/:id', validateId('userId')))
 */
export const validateId = (idField = 'id') => {
  return (req, res, next) => {
    const idSchema = Joi.object({
      [idField]: Joi.string()
        .required()
        .regex(/^[0-9a-fA-F]{24}$/)  // Valider MongoDB ObjectId
        .messages({
          'string.pattern.base': `L'ID ${idField} n'est pas valide`,
        }),
    });

    const { error } = idSchema.validate({ [idField]: req.params[idField] });

    if (error) {
      return res.status(400).json({
        success: false,
        error: 'ID invalide',
        details: error.message,
      });
    }

    next();
  };
};

/**
 * Validateur pour les filtres de pagination
 */
export const paginationSchema = Joi.object({
  page: Joi.number()
    .min(1)
    .default(1)
    .optional(),

  limit: Joi.number()
    .min(1)
    .max(100)
    .default(10)
    .optional(),

  sort: Joi.string()
    .optional(),

  filter: Joi.object()
    .optional(),
});
