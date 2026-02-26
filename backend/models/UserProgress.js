import mongoose from 'mongoose';

const userProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  lesson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson',
    required: true,
  },
  module: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Module',
    required: true,
  },
  learningPath: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LearningPath',
    required: true,
  },
  completedAt: {
    type: Date,
  },
  lastPosition: {
    type: String, // e.g., "5:32" for video timestamp
  },
}, {
  timestamps: true, // Adds createdAt and updatedAt
  // Ensures a user can only have one progress document per lesson
  unique: true, 
  index: { user: 1, lesson: 1 },
});

const UserProgress = mongoose.model('UserProgress', userProgressSchema);

export default UserProgress;
