import mongoose from 'mongoose';

const LessonSchema = new mongoose.Schema({
  module: { type: mongoose.Schema.Types.ObjectId, ref: 'CourseModule', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true }, // Denormalized for performance
  title: { type: String, required: true },
  type: { type: String, enum: ['video', 'text'], default: 'video' },
  content: String,
  videoUrl: String,
  duration: { type: Number, default: 0 }, // minutes
  order: { type: Number, required: true },
}, { timestamps: true });

LessonSchema.index({ module: 1, order: 1 });

export default mongoose.model('Lesson', LessonSchema);