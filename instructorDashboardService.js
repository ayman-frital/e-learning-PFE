import mongoose from 'mongoose';
import Course from '../../courses/models/CourseModel.js';
import Enrollment from '../../enrollments/models/EnrollmentModel.js';
import { logger } from '../../../core/index.js';

export class InstructorDashboardService {
  /**
   * Retrieves aggregated dashboard metrics for a specific instructor.
   * Uses optimized aggregation pipelines to minimize database round-trips.
   * 
   * @param {string} instructorId - The ID of the instructor
   * @returns {Promise<Object>} Dashboard metrics
   */
  static async getInstructorDashboard(instructorId) {
    try {
      const instructorObjectId = new mongoose.Types.ObjectId(instructorId);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      // 1. Aggregation on Courses
      // Gets total courses, average rating, and collects Course IDs for the next step
      const courseMetrics = await Course.aggregate([
        { 
          $match: { 
            createdBy: instructorObjectId, 
            deletedAt: null // Respect Soft Delete
          } 
        },
        {
          $group: {
            _id: null,
            totalCourses: { $sum: 1 },
            averageRating: { $avg: "$averageRating" },
            courseIds: { $push: "$_id" }
          }
        }
      ]);

      // Default values if no courses found
      if (!courseMetrics.length) {
        return {
          totalCourses: 0,
          totalEnrollments: 0,
          totalActiveStudents: 0,
          averageRatingAcrossCourses: 0,
          completionRateAcrossCourses: 0
        };
      }

      const { totalCourses, averageRating, courseIds } = courseMetrics[0];

      // 2. Aggregation on Enrollments (using courseIds from step 1)
      // Uses $facet to perform multiple counts in a single database query
      const enrollmentMetrics = await Enrollment.aggregate([
        { 
          $match: { 
            course: { $in: courseIds }, 
            deletedAt: null // Respect Soft Delete
          } 
        },
        {
          $facet: {
            // Total Enrollments
            totalCount: [
              { $count: "count" }
            ],
            // Active Students (Unique students active in last 30 days)
            activeStudents: [
              { 
                $match: { 
                  lastAccessedAt: { $gte: thirtyDaysAgo } 
                } 
              },
              { $group: { _id: "$student" } }, // Deduplicate students
              { $count: "count" }
            ],
            // Completed Enrollments (Progress = 100%)
            completions: [
              { 
                $match: { 
                  progressPercentage: 100 
                } 
              },
              { $count: "count" }
            ]
          }
        }
      ]);

      const stats = enrollmentMetrics[0];
      const totalEnrollments = stats.totalCount[0]?.count || 0;
      const totalActiveStudents = stats.activeStudents[0]?.count || 0;
      const totalCompletions = stats.completions[0]?.count || 0;

      // Calculate Completion Rate
      const completionRate = totalEnrollments > 0 
        ? (totalCompletions / totalEnrollments) * 100 
        : 0;

      return {
        totalCourses,
        totalEnrollments,
        totalActiveStudents,
        averageRatingAcrossCourses: parseFloat(averageRating.toFixed(1)),
        completionRateAcrossCourses: parseFloat(completionRate.toFixed(1))
      };

    } catch (error) {
      logger.error(`Error generating instructor dashboard: ${error.message}`, {
        instructorId,
        error
      });
      throw new Error('Failed to generate instructor dashboard metrics');
    }
  }
}