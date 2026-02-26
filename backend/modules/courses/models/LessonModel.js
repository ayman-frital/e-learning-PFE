import mongoose from 'mongoose';
import { softDeletePlugin } from '../../../core/database/softDeletePlugin.js';

const LessonSchema = new mongoose.Schema({
  module: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Module',
    required: [true, 'Module is required']
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    default: ''
  },
  content: {
    type: String,
    default: ''
  },
  // Deprecated: Use video.url instead. Kept for backward compatibility.
  videoUrl: {
    type: String,
    default: null
  },
  duration: {
    type: Number, // in minutes
    default: 0
  },
  video: {
    provider: {
      type: String,
      enum: ['youtube', 'internal'],
      required: true,
      default: 'youtube'
    },
    url: String,          // Used for YouTube videos
    storageKey: String,   // Future internal storage key (S3, R2, etc.)
    duration: Number,
    isPreview: {
      type: Boolean,
      default: false
    }
  },
  order: {
    type: Number,
    default: 0,
    min: 0
  },
  isPublished: {
    type: Boolean,
    default: true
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
LessonSchema.index({ module: 1, order: 1 });
LessonSchema.index({ createdAt: -1 });
LessonSchema.index({ order: 1 });

// Pre-save middleware to update updatedAt
LessonSchema.pre('save', function(next) {
  this.updatedAt = new Date();

  // Migration Logic: Move legacy videoUrl to new video object if needed
  if (this.videoUrl && (!this.video || !this.video.url)) {
    if (!this.video) {
      this.video = { provider: 'youtube', isPreview: false };
    }
    this.video.url = this.videoUrl;
    // Ensure provider is set (defaults to youtube via schema, but explicit here for safety)
    if (!this.video.provider) this.video.provider = 'youtube';
  }

  next();
});

LessonSchema.plugin(softDeletePlugin);

export default mongoose.model('Lesson', LessonSchema);
