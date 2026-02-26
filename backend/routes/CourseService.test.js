import * as CourseService from '../../../modules/courses/services/CourseService.js';
import Course from '../../../modules/courses/models/Course.js';
import Lesson from '../../../modules/courses/models/Lesson.js';

// Mock dependencies
jest.mock('../../../modules/courses/models/Course.js');
jest.mock('../../../modules/courses/models/Lesson.js');
jest.mock('../../../config/logger.js', () => ({
  info: jest.fn(),
  error: jest.fn(),
}));

describe('CourseService', () => {
  describe('publishCourse', () => {
    it('should publish a course if it has lessons', async () => {
      // Arrange
      const courseId = 'course_123';
      const mockCourse = { _id: courseId, title: 'Test Course', status: 'draft', save: jest.fn().mockResolvedValue(true) };
      
      Course.findById.mockResolvedValue(mockCourse);
      Lesson.countDocuments.mockResolvedValue(5); // Has lessons

      // Act
      await CourseService.publishCourse(courseId);

      // Assert
      expect(mockCourse.status).toBe('published');
      expect(mockCourse.save).toHaveBeenCalled();
    });

    it('should throw error if course has no lessons', async () => {
      // Arrange
      const courseId = 'course_empty';
      const mockCourse = { _id: courseId, title: 'Empty Course', status: 'draft' };
      
      Course.findById.mockResolvedValue(mockCourse);
      Lesson.countDocuments.mockResolvedValue(0); // No lessons

      // Act & Assert
      await expect(CourseService.publishCourse(courseId))
        .rejects
        .toThrow('Cannot publish an empty course');
    });
  });
});