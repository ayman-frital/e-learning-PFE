import Module from '../models/ModuleModel.js';
import Lesson from '../models/LessonModel.js';
import LearningPath from '../models/learningPathModel.js';

/**
 * CREATE - Add a new module to a learning path
 */
export const createModule = async (req, res) => {
  try {
    const { pathId } = req.params;
    const { title, description, order, lessons } = req.body;

    // Verify learning path exists
    const path = await LearningPath.findById(pathId);
    if (!path) {
      return res.status(404).json({
        success: false,
        message: 'Learning path not found'
      });
    }

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can create modules'
      });
    }

    // Create module
    const module = new Module({
      learningPath: pathId,
      title,
      description,
      order: order || 0,
      lessons: lessons || [],
      createdBy: req.user._id
    });

    await module.save();
    await module.populate('lessons');

    res.status(201).json({
      success: true,
      message: 'Module created successfully',
      data: module
    });
  } catch (error) {
    console.error('Error creating module:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating module',
      error: error.message
    });
  }
};

/**
 * READ - Get all modules for a learning path
 */
export const getModulesByPath = async (req, res) => {
  try {
    const { pathId } = req.params;

    // Verify learning path exists
    const path = await LearningPath.findById(pathId);
    if (!path) {
      return res.status(404).json({
        success: false,
        message: 'Learning path not found'
      });
    }

    // Get modules sorted by order
    const modules = await Module.find({
      learningPath: pathId
    })
      .populate('lessons')
      .sort({ order: 1 })
      .lean();

    res.status(200).json({
      success: true,
      data: {
        learningPath: path,
        modules,
        totalModules: modules.length,
        totalLessons: modules.reduce((sum, mod) => sum + (mod.lessons ? mod.lessons.length : 0), 0)
      }
    });
  } catch (error) {
    console.error('Error fetching modules:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching modules',
      error: error.message
    });
  }
};

/**
 * READ - Get a single module by ID
 */
export const getModuleById = async (req, res) => {
  try {
    const { moduleId } = req.params;

    const module = await Module.findById(moduleId)
      .populate('lessons')
      .populate('learningPath', 'category subcategory description');

    if (!module) {
      return res.status(404).json({
        success: false,
        message: 'Module not found'
      });
    }

    res.status(200).json({
      success: true,
      data: module
    });
  } catch (error) {
    console.error('Error fetching module:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching module',
      error: error.message
    });
  }
};

/**
 * UPDATE - Update a module
 */
export const updateModule = async (req, res) => {
  try {
    const { moduleId } = req.params;
    const { title, description, order, isPublished } = req.body;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can update modules'
      });
    }

    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({
        success: false,
        message: 'Module not found'
      });
    }

    // Update fields
    if (title) module.title = title;
    if (description !== undefined) module.description = description;
    if (order !== undefined) module.order = order;
    if (isPublished !== undefined) module.isPublished = isPublished;

    await module.save();
    await module.populate('lessons');

    res.status(200).json({
      success: true,
      message: 'Module updated successfully',
      data: module
    });
  } catch (error) {
    console.error('Error updating module:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating module',
      error: error.message
    });
  }
};

/**
 * DELETE - Delete a module
 */
export const deleteModule = async (req, res) => {
  try {
    const { moduleId } = req.params;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can delete modules'
      });
    }

    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({
        success: false,
        message: 'Module not found'
      });
    }

    // Delete all lessons in the module
    if (module.lessons.length > 0) {
      await Lesson.deleteMany({
        _id: { $in: module.lessons }
      });
    }

    // Delete the module
    await Module.findByIdAndDelete(moduleId);

    res.status(200).json({
      success: true,
      message: 'Module and its lessons deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting module:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting module',
      error: error.message
    });
  }
};

/**
 * REORDER - Reorder modules in a learning path
 */
export const reorderModules = async (req, res) => {
  try {
    const { pathId } = req.params;
    const { moduleOrder } = req.body; // Array of { moduleId, order }

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can reorder modules'
      });
    }

    if (!Array.isArray(moduleOrder) || moduleOrder.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'moduleOrder must be a non-empty array'
      });
    }

    // Update all modules
    const updatePromises = moduleOrder.map(({ moduleId, order }) =>
      Module.findByIdAndUpdate(
        moduleId,
        { order },
        { new: true }
      )
    );

    const updatedModules = await Promise.all(updatePromises);

    res.status(200).json({
      success: true,
      message: 'Modules reordered successfully',
      data: updatedModules.sort((a, b) => a.order - b.order)
    });
  } catch (error) {
    console.error('Error reordering modules:', error);
    res.status(500).json({
      success: false,
      message: 'Error reordering modules',
      error: error.message
    });
  }
};
