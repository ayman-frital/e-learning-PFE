import express from 'express';
import { authenticate } from '../middlewares/authorizationMiddleware.js';
import {
  markLessonComplete,
  getPathProgress,
  getUserDashboard,
  updateProgress,
  getLessonProgress
} from '../controllers/progressController.js';

const router = express.Router();

router.post('/complete', authenticate, markLessonComplete);
router.post('/update', authenticate, updateProgress);
router.get('/path/:pathId', authenticate, getPathProgress);
router.get('/lesson/:lessonId', authenticate, getLessonProgress);
router.get('/dashboard', authenticate, getUserDashboard);

export default router;
