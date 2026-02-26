import Lesson from '../models/LessonModel.js';
import Module from '../models/ModuleModel.js';

/**
 * CREATE - Add a new lesson to a module
 */
export const createLesson = async (req, res) => {
  try {
    const { moduleId } = req.params;
    const { title, content, videoUrl, duration } = req.body;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can create lessons'
      });
    }

    // Verify module exists
    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({
        success: false,
        message: 'Module not found'
      });
    }

    // Calculate order (next position)
    const lessonsCount = module.lessons.length;
    const order = lessonsCount;

    // Create lesson
    const lesson = new Lesson({
      module: moduleId,
      title,
      content: content || '',
      videoUrl: videoUrl || null,
      duration: duration || 0,
      order,
      createdBy: req.user._id
    });

    await lesson.save();

    // Add lesson to module
    module.lessons.push(lesson._id);
    await module.save();

    res.status(201).json({
      success: true,
      message: 'Lesson created successfully',
      data: lesson
    });
  } catch (error) {
    console.error('Error creating lesson:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating lesson',
      error: error.message
    });
  }
};

/**
 * READ - Get all lessons in a module
 */
export const getLessonsByModule = async (req, res) => {
  try {
    const { moduleId } = req.params;

    // Verify module exists
    const module = await Module.findById(moduleId)
      .populate('lessons')
      .populate('learningPath', 'category subcategory');

    if (!module) {
      return res.status(404).json({
        success: false,
        message: 'Module not found'
      });
    }

    // Sort lessons by order
    const lessons = module.lessons.sort((a, b) => a.order - b.order);

    res.status(200).json({
      success: true,
      data: {
        module: {
          _id: module._id,
          title: module.title,
          description: module.description,
          learningPath: module.learningPath
        },
        lessons,
        totalLessons: lessons.length,
        totalDuration: lessons.reduce((sum, lesson) => sum + (lesson.duration || 0), 0)
      }
    });
  } catch (error) {
    console.error('Error fetching lessons:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching lessons',
      error: error.message
    });
  }
};

/**
 * READ - Get a single lesson by ID
 */
export const getLessonById = async (req, res) => {
  try {
    const { lessonId } = req.params;

    const lesson = await Lesson.findById(lessonId);

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found'
      });
    }

    res.status(200).json({
      success: true,
      data: lesson
    });
  } catch (error) {
    console.error('Error fetching lesson:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching lesson',
      error: error.message
    });
  }
};

/**
 * UPDATE - Update a lesson
 */
export const updateLesson = async (req, res) => {
  try {
    const { lessonId } = req.params;
    const { title, description, content, videoUrl, duration, order, isPublished } = req.body;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can update lessons'
      });
    }

    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found'
      });
    }

    // Update fields
    if (title) lesson.title = title;
    if (description !== undefined) lesson.description = description;
    if (content !== undefined) lesson.content = content;
    if (videoUrl !== undefined) lesson.videoUrl = videoUrl;
    if (duration !== undefined) lesson.duration = duration;
    if (order !== undefined) lesson.order = order;
    if (isPublished !== undefined) lesson.isPublished = isPublished;

    await lesson.save();

    res.status(200).json({
      success: true,
      message: 'Lesson updated successfully',
      data: lesson
    });
  } catch (error) {
    console.error('Error updating lesson:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating lesson',
      error: error.message
    });
  }
};

/**
 * DELETE - Delete a lesson
 */
export const deleteLesson = async (req, res) => {
  try {
    const { lessonId } = req.params;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can delete lessons'
      });
    }

    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found'
      });
    }

    // Remove from module
    await Module.findByIdAndUpdate(
      {},
      { $pull: { lessons: lessonId } },
      { multi: true }
    );

    // Delete the lesson
    await Lesson.findByIdAndDelete(lessonId);

    res.status(200).json({
      success: true,
      message: 'Lesson deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting lesson:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting lesson',
      error: error.message
    });
  }
};

/**
 * REORDER - Reorder lessons in a module
 */
export const reorderLessons = async (req, res) => {
  try {
    const { moduleId } = req.params;
    const { lessonOrder } = req.body; // Array of { lessonId, order }

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can reorder lessons'
      });
    }

    if (!Array.isArray(lessonOrder) || lessonOrder.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'lessonOrder must be a non-empty array'
      });
    }

    // Update all lessons
    const updatePromises = lessonOrder.map(({ lessonId, order }) =>
      Lesson.findByIdAndUpdate(
        lessonId,
        { order },
        { new: true }
      )
    );

    const updatedLessons = await Promise.all(updatePromises);

    res.status(200).json({
      success: true,
      message: 'Lessons reordered successfully',
      data: updatedLessons.sort((a, b) => a.order - b.order)
    });
  } catch (error) {
    console.error('Error reordering lessons:', error);
    res.status(500).json({
      success: false,
      message: 'Error reordering lessons',
      error: error.message
    });
  }
};

/**
 * BATCH - Get lessons for multiple modules
 */
export const getLessonsByModules = async (req, res) => {
  try {
    const { moduleIds } = req.body;

    if (!Array.isArray(moduleIds) || moduleIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'moduleIds must be a non-empty array'
      });
    }

    const modules = await Module.find({
      _id: { $in: moduleIds }
    }).populate('lessons');

    res.status(200).json({
      success: true,
      data: modules
    });
  } catch (error) {
    console.error('Error fetching lessons by modules:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching lessons',
      error: error.message
    });
  }
};
