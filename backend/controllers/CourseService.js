import mongoose from 'mongoose';
import Course from '../models/Course.js';
import CourseModule from '../models/CourseModule.js';
import Lesson from '../models/Lesson.js';

export const createCourse = async (data, userId) => {
  return await Course.create({ ...data, createdBy: userId });
};

export const publishCourse = async (courseId) => {
  const course = await Course.findById(courseId);
  if (!course) throw new Error('Course not found');

  const lessonCount = await Lesson.countDocuments({ course: courseId });
  if (lessonCount === 0) throw new Error('Cannot publish an empty course');

  course.status = 'published';
  return await course.save();
};

export const calculateTotalDuration = async (courseId) => {
  const result = await Lesson.aggregate([
    { $match: { course: new mongoose.Types.ObjectId(courseId) } },
    { $group: { _id: null, total: { $sum: '$duration' } } }
  ]);
  
  const duration = result[0]?.total || 0;
  await Course.findByIdAndUpdate(courseId, { totalDuration: duration });
  return duration;
};

export const getCourseStructure = async (courseId, isStudent = false) => {
  const query = { _id: courseId };
  if (isStudent) query.status = 'published';

  const course = await Course.findOne(query).lean();
  if (!course) return null;

  const modules = await CourseModule.find({ course: courseId }).sort('order').lean();
  const lessons = await Lesson.find({ course: courseId }).sort('order').lean();

  const modulesWithLessons = modules.map(mod => ({
    ...mod,
    lessons: lessons.filter(l => l.module.toString() === mod._id.toString())
  }));

  return { ...course, modules: modulesWithLessons };
};