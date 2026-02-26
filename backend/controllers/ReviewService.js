import Review from '../models/Review.js';
import Enrollment from '../../enrollments/models/Enrollment.js';
import Course from '../../courses/models/Course.js';

export const createReview = async (userId, courseId, rating, comment) => {
  // 1. Check if course exists and is published
  const course = await Course.findOne({ _id: courseId, status: 'published' });
  if (!course) throw new Error('Course not found or is not published');

  // 2. Check if user is enrolled
  const isEnrolled = await Enrollment.exists({ student: userId, course: courseId });
  if (!isEnrolled) {
    throw new Error('You must be enrolled in this course to leave a review');
  }

  // 3. Use findOneAndUpdate with upsert to create or update review.
  // The unique index on the model will prevent duplicates, but this handles updates gracefully.
  const review = await Review.findOneAndUpdate(
    { user: userId, course: courseId },
    { rating, comment },
    { new: true, upsert: true, runValidators: true }
  );

  return review;
};

export const getReviewsByCourse = async (courseId, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  
  const reviews = await Review.find({ course: courseId })
    .populate('user', 'username') // Only expose non-sensitive user fields
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean();

  const total = await Review.countDocuments({ course: courseId });

  return {
    reviews,
    total,
    page,
    pages: Math.ceil(total / limit)
  };
};

export const deleteReview = async (reviewId, userId, isAdmin = false) => {
  const review = await Review.findById(reviewId);
  if (!review) throw new Error('Review not found');

  // Allow deletion if user owns it OR is an admin
  if (review.user.toString() !== userId.toString() && !isAdmin) {
    throw new Error('Not authorized to delete this review');
  }

  // Use findOneAndDelete to trigger the 'pre' and 'post' hooks in the model
  const deletedReview = await Review.findOneAndDelete({ _id: reviewId });
  if (!deletedReview) {
    throw new Error('Review not found during deletion');
  }
  
  return true;
};