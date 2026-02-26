import Certificate from '../models/Certificate.js';
import UserProgress from '../models/UserProgress.js';
import Module from '../models/ModuleModel.js';
import Lesson from '../models/LessonModel.js';
import { v4 as uuidv4 } from 'uuid';

// @desc    Claim a certificate for a completed learning path
// @route   POST /api/certificates/claim
// @access  Private
export const claimCertificate = async (req, res) => {
  const { learningPathId } = req.body;
  const userId = req.user._id;

  try {
    // 1. Check if certificate already exists
    const existingCert = await Certificate.findOne({ user: userId, learningPath: learningPathId });
    if (existingCert) {
      return res.status(200).json({ success: true, data: existingCert });
    }

    // 2. Verify completion (Double-check logic)
    const modules = await Module.find({ learningPath: learningPathId }).select('_id');
    const moduleIds = modules.map(m => m._id);
    
    const totalLessons = await Lesson.countDocuments({ module: { $in: moduleIds } });
    const completedLessons = await UserProgress.countDocuments({ 
      user: userId, 
      learningPath: learningPathId 
    });

    if (completedLessons < totalLessons || totalLessons === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Course not 100% complete. Cannot claim certificate.' 
      });
    }

    // 3. Issue Certificate
    const certificate = await Certificate.create({
      user: userId,
      learningPath: learningPathId,
      certificateCode: uuidv4().split('-')[0].toUpperCase() + '-' + Date.now().toString().slice(-6)
    });

    res.status(201).json({ success: true, data: certificate });

  } catch (error) {
    console.error('Error claiming certificate:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get all certificates for the logged-in user
// @route   GET /api/certificates
// @access  Private
export const getMyCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find({ user: req.user._id })
      .populate('learningPath', 'name category description')
      .sort({ issueDate: -1 });

    res.status(200).json({ success: true, data: certificates });
  } catch (error) {
    console.error('Error fetching certificates:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get a specific certificate by ID
// @route   GET /api/certificates/:id
// @access  Private
export const getCertificateById = async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.id)
      .populate('learningPath', 'name')
      .populate('user', 'username');

    if (!certificate) {
      return res.status(404).json({ success: false, message: 'Certificate not found' });
    }

    // Allow viewing if user owns it OR is admin
    if (certificate.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.status(200).json({ success: true, data: certificate });
  } catch (error) {
    console.error('Error fetching certificate:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};