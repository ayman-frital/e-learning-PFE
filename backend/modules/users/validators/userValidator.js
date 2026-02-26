import Joi from 'joi';

export const createUserSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().optional(),
  organizationId: Joi.string().optional(),
});

export const updateUserSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).optional(),
  email: Joi.string().email().optional(),
  // Password updates should go through a specific endpoint
});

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
        error: 'Validation Error',
        details: errorMessages,
      });
    }

    req.body = value;
    next();
  };
};

export const validateId = (idField = 'id') => {
  return (req, res, next) => {
    const idSchema = Joi.object({
      [idField]: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
    });

    const { error } = idSchema.validate({ [idField]: req.params[idField] });

    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Invalid ID',
      });
    }
    next();
  };
};