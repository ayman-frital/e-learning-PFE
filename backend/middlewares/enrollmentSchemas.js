import Joi from 'joi';

export const enrollStudentSchema = Joi.object({
  courseId: Joi.string().hex().length(24).required(),
});

export const completeLessonSchema = Joi.object({
  courseId: Joi.string().hex().length(24).required(),
  lessonId: Joi.string().hex().length(24).required(),
});