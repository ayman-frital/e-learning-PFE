import Enrollment from '../models/Enrollment.js';
import Lesson from '../../courses/models/Lesson.js';
import Course from '../../courses/models/Course.js';

export const enrollStudent = async (studentId, courseId) => {
  const course = await Course.findOne({ _id: courseId, status: 'published' });
  if (!course) throw new Error('Course not available or not published');

  const enrollment = await Enrollment.findOneAndUpdate(
    { student: studentId, course: courseId },
    { $setOnInsert: { enrolledAt: new Date() } },
    { upsert: true, new: true }
  );
  return enrollment;
};

export const updateProgress = async (studentId, courseId, lessonId) => {
  const enrollment = await Enrollment.findOne({ student: studentId, course: courseId });
  if (!enrollment) throw new Error('Student not enrolled in this course');

  const alreadyCompleted = enrollment.completedLessons.some(id => id.toString() === lessonId);
  if (!alreadyCompleted) {
    enrollment.completedLessons.push(lessonId);
  }

  const totalLessons = await Lesson.countDocuments({ course: courseId });
  const completedCount = enrollment.completedLessons.length;
  
  enrollment.progressPercentage = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);
  enrollment.lastAccessedAt = new Date();

  if (enrollment.progressPercentage === 100 && !enrollment.completedAt) {
    enrollment.completedAt = new Date();
  }

  return await enrollment.save();
};