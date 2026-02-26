import express from 'express';
import * as EnrollmentController from '../controllers/EnrollmentController.js';
import { authenticate } from '../../../middlewares/authorizationMiddleware.js';

const router = express.Router();

router.post('/', authenticate, EnrollmentController.enroll);
router.post('/complete-lesson', authenticate, EnrollmentController.completeLesson);

export default router;