import mongoose from 'mongoose';
import { softDeletePlugin } from '../../../core/database/softDeletePlugin.js';

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }, // Ensure Category model is accessible
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  thumbnail: String,
  totalDuration: { type: Number, default: 0 }, // in minutes
  level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
  
  // NEW FIELDS FOR RATINGS
  averageRating: { 
    type: Number, 
    default: 0, 
    min: 0, 
    max: 5,
    set: val => Math.round(val * 10) / 10 // Round to 1 decimal place
  },
  totalReviews: { type: Number, default: 0 },

  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

CourseSchema.index({ status: 1 });
CourseSchema.index({ slug: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });

CourseSchema.plugin(softDeletePlugin);

export default mongoose.model('Course', CourseSchema);