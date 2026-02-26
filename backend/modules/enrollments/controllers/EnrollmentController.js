import * as EnrollmentService from '../services/EnrollmentService.js';

export const enroll = async (req, res) => {
  try {
    const enrollment = await EnrollmentService.enrollStudent(req.user._id, req.body.courseId);
    res.status(201).json({ success: true, data: enrollment });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const completeLesson = async (req, res) => {
  try {
    const { courseId, lessonId } = req.body;
    const enrollment = await EnrollmentService.updateProgress(req.user._id, courseId, lessonId);
    res.status(200).json({ success: true, data: enrollment });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};