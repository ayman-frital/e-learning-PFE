import mongoose from 'mongoose';
import { softDeletePlugin } from '../../../core/database/softDeletePlugin.js';

const ModuleSchema = new mongoose.Schema({
  learningPath: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LearningPath',
    required: [true, 'Learning path is required']
  },
  title: {
    type: String,
    required: [true, 'Module title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    default: ''
  },
  order: {
    type: Number,
    required: true,
    min: 0
  },
  lessons: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson'
  }],
  isPublished: {
    type: Boolean,
    default: false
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
ModuleSchema.index({ learningPath: 1, order: 1 });
ModuleSchema.index({ learningPath: 1, isPublished: 1 });
ModuleSchema.index({ createdAt: -1 });

// Pre-save middleware to set updatedAt
ModuleSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Pre-remove middleware to clean up lessons
ModuleSchema.pre('findByIdAndDelete', async function(next) {
  const module = await this.model.findById(this.getFilter()._id);
  if (module && module.lessons.length > 0) {
    // Delete associated lessons
    await mongoose.model('Lesson').deleteMany({
      _id: { $in: module.lessons }
    });
  }
  next();
});

ModuleSchema.plugin(softDeletePlugin);

export default mongoose.model('Module', ModuleSchema);
