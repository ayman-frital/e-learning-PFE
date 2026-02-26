import mongoose from 'mongoose';

const UserProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  lesson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson',
    required: true
  },
  // Denormalized fields for fast aggregation (avoiding deep lookups)
  module: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Module',
    required: true,
    index: true
  },
  learningPath: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LearningPath',
    required: true,
    index: true
  },
  completedAt: {
    type: Date,
    default: Date.now
  },
  // For future feature: "Resume video at 05:30"
  lastPosition: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// COMPOUND INDEXES - CRITICAL FOR PERFORMANCE

// 1. Ensure a user can only complete a lesson once (Idempotency at DB level)
UserProgressSchema.index({ user: 1, lesson: 1 }, { unique: true });

// 2. Fast Dashboard Queries: "Show me all progress for User X in Path Y"
UserProgressSchema.index({ user: 1, learningPath: 1 });

export default mongoose.model('UserProgress', UserProgressSchema);