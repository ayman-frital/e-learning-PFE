import mongoose from 'mongoose';

const CourseModuleSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  title: { type: String, required: true },
  description: String,
  order: { type: Number, required: true },
}, { timestamps: true });

CourseModuleSchema.index({ course: 1, order: 1 });

export default mongoose.model('CourseModule', CourseModuleSchema);