import UserProgress from '../models/UserProgress.js';
import Certificate from '../models/Certificate.js';
import Lesson from '../models/LessonModel.js';
import Module from '../models/ModuleModel.js';
import mongoose from 'mongoose';

// @desc    Mark a lesson as complete
// @route   POST /api/progress/complete
// @access  Private
export const markLessonComplete = async (req, res) => {
  const { lessonId, moduleId, learningPathId } = req.body;
  const userId = req.user._id;

  if (!lessonId || !moduleId || !learningPathId) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  try {
    // Verify hierarchy
    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({ success: false, message: 'Lesson not found' });
    }
    if (lesson.module.toString() !== moduleId) {
      return res.status(400).json({ success: false, message: 'Lesson does not belong to this module' });
    }

    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({ success: false, message: 'Module not found' });
    }
    if (module.learningPath.toString() !== learningPathId) {
      return res.status(400).json({ success: false, message: 'Module does not belong to this learning path' });
    }

    // Atomic Upsert: Idempotent operation
    // If record exists, it updates timestamp. If not, it creates it.
    const progress = await UserProgress.findOneAndUpdate(
      { user: userId, lesson: lessonId },
      {
        user: userId,
        lesson: lessonId,
        module: moduleId,
        learningPath: learningPathId,
        completedAt: new Date()
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(200).json({
      success: true,
      data: progress
    });
  } catch (error) {
    console.error('Error marking lesson complete:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get progress for a specific Learning Path (Dashboard Detail)
// @route   GET /api/progress/path/:pathId
// @access  Private
export const getPathProgress = async (req, res) => {
  const { pathId } = req.params;
  const userId = req.user._id;

  try {
    // 1. Get all modules for this path to calculate total lessons
    // We need the structure to determine the "Next Lesson"
    const modules = await Module.find({ learningPath: pathId })
      .sort({ order: 1 })
      .lean();

    const moduleIds = modules.map(m => m._id);

    // 2. Get all lessons for these modules
    const allLessons = await Lesson.find({ module: { $in: moduleIds } })
      .sort({ order: 1 }) // Important: Sort by order within module
      .select('_id module title duration')
      .lean();

    // 3. Get user's completed lessons for this path
    const userProgress = await UserProgress.find({
      user: userId,
      learningPath: pathId
    }).select('lesson').lean();

    const completedLessonIds = new Set(userProgress.map(p => p.lesson.toString()));

    // 4. Calculate Stats
    // Check for certificate
    const certificate = await Certificate.findOne({ user: userId, learningPath: pathId }).select('_id');

    const totalLessons = allLessons.length;
    const completedCount = completedLessonIds.size;
    const percentage = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);

    // 5. Determine "Next Lesson" (Continue Learning Engine)
    let nextLesson = null;
    
    // Iterate through modules in order
    for (const mod of modules) {
      // Filter lessons for this module, ensuring they are sorted by order
      const moduleLessons = allLessons.filter(l => l.module.toString() === mod._id.toString());
      
      // Find first incomplete lesson
      const incomplete = moduleLessons.find(l => !completedLessonIds.has(l._id.toString()));
      
      if (incomplete) {
        nextLesson = incomplete;
        break; // Found the next one, stop searching
      }
    }

    res.status(200).json({
      success: true,
      data: {
        totalLessons,
        completedCount,
        percentage,
        isCompleted: percentage === 100,
        nextLesson, // Can be null if course is complete
        completedLessonIds: Array.from(completedLessonIds),
        certificateId: certificate ? certificate._id : null
      }
    });

  } catch (error) {
    console.error('Error fetching path progress:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get User Dashboard Summary (All started paths)
// @route   GET /api/progress/dashboard
// @access  Private
export const getUserDashboard = async (req, res) => {
  const userId = req.user._id;

  try {
    // Aggregation Pipeline for High Performance Summary
    const progressSummary = await UserProgress.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(userId) } },
      {
        $group: {
          _id: '$learningPath',
          completedCount: { $sum: 1 },
          lastActive: { $max: '$completedAt' }
        }
      },
      {
        $lookup: {
          from: 'learningpaths', // Ensure this matches your collection name (usually lowercase plural)
          localField: '_id',
          foreignField: '_id',
          as: 'pathDetails'
        }
      },
      { $unwind: '$pathDetails' },
      { $sort: { lastActive: -1 } } // Most recently active first
    ]);

    res.status(200).json({
      success: true,
      data: progressSummary
    });
  } catch (error) {
    console.error('Error fetching dashboard:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Update progress (e.g. last video position) without completing
// @route   POST /api/progress/update
// @access  Private
export const updateProgress = async (req, res) => {
  const { lessonId, moduleId, learningPathId, lastPosition } = req.body;
  const userId = req.user._id;

  try {
    // Atomic Upsert: Update position, create if doesn't exist
    const progress = await UserProgress.findOneAndUpdate(
      { user: userId, lesson: lessonId },
      {
        user: userId,
        lesson: lessonId,
        module: moduleId,
        learningPath: learningPathId,
        lastPosition: lastPosition,
        // We do NOT set completedAt here
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(200).json({ success: true, data: progress });
  } catch (error) {
    console.error('Error updating progress:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get progress for a specific lesson
// @route   GET /api/progress/lesson/:lessonId
// @access  Private
export const getLessonProgress = async (req, res) => {
  const { lessonId } = req.params;
  const userId = req.user._id;

  try {
    const progress = await UserProgress.findOne({ user: userId, lesson: lessonId });
    
    res.status(200).json({
      success: true,
      data: progress || null
    });
  } catch (error) {
    console.error('Error fetching lesson progress:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
