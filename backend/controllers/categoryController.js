import Category from '../models/CategoryModel.js';
import LearningPath from '../models/learningPathModel.js';

/**
 * CREATE - Add a new category
 */
export const createCategory = async (req, res) => {
  try {
    const { name, description, icon, color, order } = req.body;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can create categories'
      });
    }

    // Check if category already exists
    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: 'Category already exists'
      });
    }

    // Create category
    const category = new Category({
      name: name.trim(),
      description: description || '',
      icon: icon || null,
      color: color || '#6366f1',
      order: order || 0,
      createdBy: req.user._id
    });

    await category.save();

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: category
    });
  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating category',
      error: error.message
    });
  }
};

/**
 * READ - Get all categories
 */
export const getAllCategories = async (req, res) => {
  try {
    const { includeInactive } = req.query;
    
    const filter = includeInactive === 'true' ? {} : { isActive: true };
    
    const categories = await Category.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .populate('createdBy', 'username email');

    res.status(200).json({
      success: true,
      data: categories,
      total: categories.length
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message
    });
  }
};

/**
 * READ - Get a single category by ID
 */
export const getCategoryById = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const category = await Category.findById(categoryId)
      .populate('createdBy', 'username email');

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    res.status(200).json({
      success: true,
      data: category
    });
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching category',
      error: error.message
    });
  }
};

/**
 * UPDATE - Update a category
 */
export const updateCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { name, description, icon, color, order, isActive } = req.body;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can update categories'
      });
    }

    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Check if new name already exists (if name is being changed)
    if (name && name !== category.name) {
      const existingCategory = await Category.findOne({ name });
      if (existingCategory) {
        return res.status(400).json({
          success: false,
          message: 'Category name already exists'
        });
      }
    }

    // Update fields
    if (name) category.name = name.trim();
    if (description !== undefined) category.description = description;
    if (icon !== undefined) category.icon = icon;
    if (color !== undefined) category.color = color;
    if (order !== undefined) category.order = order;
    if (isActive !== undefined) category.isActive = isActive;

    await category.save();

    res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      data: category
    });
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating category',
      error: error.message
    });
  }
};

/**
 * DELETE - Delete a category
 */
export const deleteCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    // Check authorization (admin only)
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can delete categories'
      });
    }

    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Check if there are learning paths using this category
    const pathsCount = await LearningPath.countDocuments({ category: categoryId });
    if (pathsCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category with ${pathsCount} associated learning paths. Delete or reassign them first.`
      });
    }

    // Delete the category
    await Category.findByIdAndDelete(categoryId);

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting category',
      error: error.message
    });
  }
};

/**
 * Get categories with formations count
 */
export const getCategoriesWithStats = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true })
      .sort({ order: 1 })
      .lean();

    // Get formation count for each category
    const categoriesWithStats = await Promise.all(
      categories.map(async (cat) => {
        const formationCount = await LearningPath.countDocuments({
          category: cat._id,
          isPublished: true
        });
        return {
          ...cat,
          formationCount
        };
      })
    );

    res.status(200).json({
      success: true,
      data: categoriesWithStats
    });
  } catch (error) {
    console.error('Error fetching categories with stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message
    });
  }
};
