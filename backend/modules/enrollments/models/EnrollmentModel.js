import mongoose from 'mongoose';
import { softDeletePlugin } from '../../../core/database/softDeletePlugin.js';

const EnrollmentSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  completedLessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  progressPercentage: { type: Number, default: 0, min: 0, max: 100 },
  completedAt: Date,
  enrolledAt: { type: Date, default: Date.now },
  lastAccessedAt: { type: Date, default: Date.now }
}, { timestamps: true });

EnrollmentSchema.index({ student: 1, course: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });

EnrollmentSchema.plugin(softDeletePlugin);

export default mongoose.model('Enrollment', EnrollmentSchema);