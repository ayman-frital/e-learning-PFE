import * as ReviewService from '../services/ReviewService.js';

export const addReview = async (req, res, next) => {
  try {
    const { courseId, rating, comment } = req.body;
    const review = await ReviewService.createReview(req.user._id, courseId, rating, comment);
    res.status(201).json({ success: true, data: review });
  } catch (error) {
    // Pass error to the global error handler
    next(error);
  }
};

export const getCourseReviews = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    const result = await ReviewService.getReviewsByCourse(courseId, page, limit);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

export const deleteReview = async (req, res, next) => {
  try {
    const { reviewId } = req.params;
    // Assuming your auth middleware adds isAdmin to req.user
    const isAdmin = req.user.roleSlug === 'super-admin' || req.user.roleSlug === 'org-admin';
    
    await ReviewService.deleteReview(reviewId, req.user._id, isAdmin);
    res.status(200).json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    next(error);
  }
};