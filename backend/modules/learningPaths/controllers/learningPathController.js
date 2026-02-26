import LearningPath from '../models/learningPathModel.js';
import Category from '../models/CategoryModel.js';
import Module from '../models/ModuleModel.js';
import Lesson from '../models/LessonModel.js';

/**
 * CREATE - Add a new learning path (formation)
 */
export const createLearningPath = async (req, res) => {
  try {
    const { categoryId, name, description, technologies, isPublished } = req.body;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can create learning paths'
      });
    }

    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Create learning path
    const learningPath = new LearningPath({
      category: categoryId,
      name: name.trim(),
      description: description.trim(),
      technologies: technologies || [],
      isPublished: isPublished || false,
      createdBy: req.user._id
    });

    await learningPath.save();
    await learningPath.populate('category', 'name description');

    res.status(201).json({
      success: true,
      message: 'Learning path created successfully',
      data: learningPath
    });
  } catch (error) {
    console.error('Error creating learning path:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating learning path',
      error: error.message
    });
  }
};

/**
 * READ - Get all learning paths (public - only published ones by default)
 */
export const getAllLearningPaths = async (req, res) => {
  try {
    const { published, categoryId, includeAll } = req.query;
    
    // Build filter
    let filter = {};
    
    // If admin and includeAll is true, show all
    if (req.user && req.user.isAdmin && includeAll === 'true') {
      // No filter
    } else {
      // Show only published by default for non-admins
      filter.isPublished = true;
    }

    // Filter by category if provided
    if (categoryId) {
      filter.category = categoryId;
    }

    const learningPaths = await LearningPath.find(filter)
      .populate('category', 'name description color icon')
      .populate('createdBy', 'username')
      .sort({ order: 1, createdAt: -1 })
      .lean();

    // Count modules for each path
    const pathsWithModuleCount = await Promise.all(
      learningPaths.map(async (path) => {
        const moduleCount = await Module.countDocuments({ learningPath: path._id });
        return {
          ...path,
          moduleCount
        };
      })
    );

    res.status(200).json({
      success: true,
      data: pathsWithModuleCount,
      total: pathsWithModuleCount.length
    });
  } catch (error) {
    console.error('Error fetching learning paths:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching learning paths',
      error: error.message
    });
  }
};

/**
 * READ - Get a single learning path by ID
 */
export const getLearningPathById = async (req, res) => {
  try {
    const { pathId } = req.params;

    const learningPath = await LearningPath.findById(pathId)
      .populate('category', 'name description icon color')
      .populate('createdBy', 'username email')
      .populate({
        path: 'modules',
        model: 'Module'
      });

    if (!learningPath) {
      return res.status(404).json({
        success: false,
        message: 'Learning path not found'
      });
    }

    // Get modules and their lesson counts
    const modules = await Module.find({ learningPath: pathId })
      .populate('lessons')
      .sort({ order: 1 })
      .lean();

    res.status(200).json({
      success: true,
      data: {
        ...learningPath.toObject(),
        modules,
        moduleCount: modules.length,
        totalLessons: modules.reduce((sum, mod) => sum + (mod.lessons?.length || 0), 0)
      }
    });
  } catch (error) {
    console.error('Error fetching learning path:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching learning path',
      error: error.message
    });
  }
};

/**
 * UPDATE - Update a learning path
 */
export const updateLearningPath = async (req, res) => {
  try {
    const { pathId } = req.params;
    const { categoryId, name, description, technologies, isPublished, order } = req.body;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can update learning paths'
      });
    }

    const learningPath = await LearningPath.findById(pathId);
    if (!learningPath) {
      return res.status(404).json({
        success: false,
        message: 'Learning path not found'
      });
    }

    // Verify category exists if being changed
    if (categoryId && categoryId !== learningPath.category.toString()) {
      const category = await Category.findById(categoryId);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
      learningPath.category = categoryId;
    }

    // Update fields
    if (name) learningPath.name = name.trim();
    if (description) learningPath.description = description.trim();
    if (technologies) learningPath.technologies = technologies;
    if (isPublished !== undefined) learningPath.isPublished = isPublished;
    if (order !== undefined) learningPath.order = order;

    await learningPath.save();
    await learningPath.populate('category', 'name description');

    res.status(200).json({
      success: true,
      message: 'Learning path updated successfully',
      data: learningPath
    });
  } catch (error) {
    console.error('Error updating learning path:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating learning path',
      error: error.message
    });
  }
};

/**
 * DELETE - Delete a learning path and all its modules/lessons
 */
export const deleteLearningPath = async (req, res) => {
  try {
    const { pathId } = req.params;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can delete learning paths'
      });
    }

    const learningPath = await LearningPath.findById(pathId);
    if (!learningPath) {
      return res.status(404).json({
        success: false,
        message: 'Learning path not found'
      });
    }

    // Get all modules for this path
    const modules = await Module.find({ learningPath: pathId });

    // Delete all lessons in all modules
    const lessonIds = modules.flatMap(mod => mod.lessons);
    if (lessonIds.length > 0) {
      await Lesson.deleteMany({ _id: { $in: lessonIds } });
    }

    // Delete all modules
    await Module.deleteMany({ learningPath: pathId });

    // Delete the learning path
    await LearningPath.findByIdAndDelete(pathId);

    res.status(200).json({
      success: true,
      message: 'Learning path, modules, and lessons deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting learning path:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting learning path',
      error: error.message
    });
  }
};

/**
 * Get learning path by ID with full details (for tech detail pages)
 */
export const getTechnologyDetails = async (req, res) => {
  try {
    const { pathId, techId } = req.params;

    const learningPath = await LearningPath.findById(pathId);
    if (!learningPath) {
      return res.status(404).json({
        success: false,
        message: 'Learning path not found'
      });
    }

    const technology = learningPath.technologies.id(techId);
    if (!technology) {
      return res.status(404).json({
        success: false,
        message: 'Technology not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        learningPath: {
          _id: learningPath._id,
          name: learningPath.name,
          description: learningPath.description,
          category: learningPath.category
        },
        technology
      }
    });
  } catch (error) {
    console.error('Error fetching technology details:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching technology details',
      error: error.message
    });
  }
};
