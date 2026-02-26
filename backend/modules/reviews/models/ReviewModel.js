import mongoose from 'mongoose';
import Course from '../../../modules/courses/models/Course.js';
import { softDeletePlugin } from '../../../core/database/softDeletePlugin.js';

const ReviewSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  course: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Course', 
    required: true 
  },
  rating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  comment: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 500 
  }
}, { timestamps: true });

// Prevent multiple reviews per user per course
ReviewSchema.index({ course: 1, user: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });
ReviewSchema.index({ course: 1 }); // Index for faster aggregation

// Static method to calculate average rating using an aggregation pipeline
ReviewSchema.statics.calculateAverageRating = async function(courseId) {
  const stats = await this.aggregate([
    { $match: { course: courseId } },
    {
      $group: {
        _id: '$course',
        totalReviews: { $sum: 1 },
        averageRating: { $avg: '$rating' }
      }
    }
  ]);

  try {
    if (stats.length > 0) {
      await Course.findByIdAndUpdate(courseId, {
        totalReviews: stats[0].totalReviews,
        averageRating: stats[0].averageRating
      });
    } else {
      // If no reviews exist, reset to 0
      await Course.findByIdAndUpdate(courseId, {
        totalReviews: 0,
        averageRating: 0
      });
    }
  } catch (err) {
    console.error(err);
  }
};

// Call calculateAverageRating after a review is saved
ReviewSchema.post('save', function() {
  this.constructor.calculateAverageRating(this.course);
});

// Call calculateAverageRating before a review is removed
// We use a pre-hook on findOneAndDelete to access the document before it's gone
ReviewSchema.pre('findOneAndDelete', async function(next) {
  // `this.getFilter()` gets the query conditions, e.g., { _id: reviewId }
  this.doc = await this.model.findOne(this.getFilter());
  next();
});

ReviewSchema.post('findOneAndDelete', async function() {
  if (this.doc) {
    await this.doc.constructor.calculateAverageRating(this.doc.course);
  }
});

ReviewSchema.plugin(softDeletePlugin);

export default mongoose.model('Review', ReviewSchema);