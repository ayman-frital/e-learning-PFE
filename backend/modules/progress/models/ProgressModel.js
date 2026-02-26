import mongoose from 'mongoose';
import { softDeletePlugin } from '../../../core/database/softDeletePlugin.js';

const ProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  resource: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resource',
    required: true
  },
  status: {
    type: String,
    enum: ['not_started', 'in_progress', 'completed'],
    default: 'not_started'
  },
  percentage: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  lastAccessed: {
    type: Date,
    default: Date.now
  },
  completedAt: {
    type: Date,
    default: null
  },
  timeSpent: {
    type: Number, // in seconds
    default: 0
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Index for efficient queries
ProgressSchema.index({ user: 1, resource: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });
ProgressSchema.index({ user: 1, status: 1 });
ProgressSchema.index({ lastAccessed: -1 });

// Update lastAccessed when accessing resource
ProgressSchema.pre('save', function(next) {
  if (this.isModified('percentage') || this.isModified('status')) {
    this.lastAccessed = new Date();
  }
  
  // Auto-complete when percentage reaches 100
  if (this.percentage === 100 && this.status !== 'completed') {
    this.status = 'completed';
    this.completedAt = new Date();
  }
  
  // Auto-mark as in_progress when accessing
  if (this.percentage > 0 && this.status === 'not_started') {
    this.status = 'in_progress';
  }
  
  next();
});

ProgressSchema.plugin(softDeletePlugin);

export default mongoose.model('Progress', ProgressSchema);
