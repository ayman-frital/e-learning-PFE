import express from 'express';
import * as analyticsController from '../controllers/analyticsController.js';
import { authMiddleware, authorizeRoles } from '../../../core/index.js';

const router = express.Router();

router.use(authMiddleware);

router.get(
  '/instructor/:instructorId',
  authorizeRoles('admin', 'instructor'),
  analyticsController.getInstructorDashboard
);

export default router;