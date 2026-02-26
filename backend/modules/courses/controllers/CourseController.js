import * as CourseService from '../services/CourseService.js';

export const create = async (req, res) => {
  try {
    const course = await CourseService.createCourse(req.body, req.user._id);
    res.status(201).json({ success: true, data: course });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const publish = async (req, res) => {
  try {
    const course = await CourseService.publishCourse(req.params.id);
    res.status(200).json({ success: true, data: course });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getOne = async (req, res) => {
  try {
    const isStudent = !req.user.isAdmin;
    const course = await CourseService.getCourseStructure(req.params.id, isStudent);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    res.status(200).json({ success: true, data: course });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};