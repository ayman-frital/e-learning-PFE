import Joi from 'joi';

export const createReviewSchema = Joi.object({
  courseId: Joi.string().hex().length(24).required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  comment: Joi.string().trim().min(5).max(500).required()
});

export const getReviewsSchema = Joi.object({
  courseId: Joi.string().hex().length(24).required(),
});