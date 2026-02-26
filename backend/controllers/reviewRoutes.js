import express from 'express';
import * as ReviewController from '../controllers/ReviewController.js';
import { protect as authenticate } from '../../../config/authMiddleware.js'; // Assuming this is your main auth middleware
import { validateRequest } from '../../../middlewares/validateRequest.js';
import { createReviewSchema, getReviewsSchema } from '../validators/reviewSchemas.js';

const router = express.Router();

// Public: Get reviews for a course
router.get('/course/:courseId', validateRequest(getReviewsSchema, 'params'), ReviewController.getCourseReviews);

// Private: Add or update a review
router.post('/', authenticate, validateRequest(createReviewSchema), ReviewController.addReview);

// Private: Delete a review (owner or admin)
router.delete('/:reviewId', authenticate, ReviewController.deleteReview);

export default router;