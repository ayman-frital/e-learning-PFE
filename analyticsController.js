import { InstructorDashboardService } from '../services/instructorDashboardService.js';

export const getInstructorDashboard = async (req, res) => {
  try {
    const { instructorId } = req.params;
    const requestingUser = req.user;

    // Access Control: Admin or the instructor themselves
    if (requestingUser.role !== 'admin' && requestingUser._id.toString() !== instructorId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: You can only view your own dashboard'
      });
    }

    const metrics = await InstructorDashboardService.getInstructorDashboard(instructorId);

    res.status(200).json({
      success: true,
      data: metrics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};