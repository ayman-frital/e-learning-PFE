import mongoose from 'mongoose';
import TechnologySchema from './TechnologyModel.js';
import { softDeletePlugin } from '../../../core/database/softDeletePlugin.js';

const LearningPathSchema = new mongoose.Schema({
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required']
  },
  name: {
    type: String,
    required: [true, 'Formation name is required'],
    trim: true,
    maxlength: [200, 'Name cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  technologies: [TechnologySchema],
  isPublished: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for efficient queries
LearningPathSchema.index({ category: 1, isPublished: 1 });
LearningPathSchema.index({ name: 1 });
LearningPathSchema.index({ createdAt: -1 });

// Pre-save middleware to update updatedAt
LearningPathSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

LearningPathSchema.plugin(softDeletePlugin);

const LearningPath = mongoose.model('LearningPath', LearningPathSchema);
export default LearningPath;