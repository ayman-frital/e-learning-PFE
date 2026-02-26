import mongoose from 'mongoose';
import { softDeletePlugin } from '../../../core/database/softDeletePlugin.js';

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    trim: true,
    maxlength: [100, 'Category name cannot exceed 100 characters']
  },
  description: {
    type: String,
    default: '',
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  icon: {
    type: String,
    default: null
  },
  color: {
    type: String,
    default: '#6366f1'
  },
  isActive: {
    type: Boolean,
    default: true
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
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient queries
CategorySchema.index({ name: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });
CategorySchema.index({ isActive: 1 });
CategorySchema.index({ order: 1 });

// Pre-save middleware to update updatedAt
CategorySchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

CategorySchema.plugin(softDeletePlugin);

export default mongoose.model('Category', CategorySchema);
