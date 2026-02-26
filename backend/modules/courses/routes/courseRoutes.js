import express from 'express';
import * as CourseController from '../controllers/CourseController.js';
import { authenticate, requireAdmin } from '../../../middlewares/authorizationMiddleware.js';

const router = express.Router();

router.post('/', authenticate, requireAdmin, CourseController.create);
router.put('/:id/publish', authenticate, requireAdmin, CourseController.publish);
router.get('/:id', authenticate, CourseController.getOne);

export default router;