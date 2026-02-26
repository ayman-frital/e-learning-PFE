import Lesson from '../models/LessonModel.js';
import Course from '../models/CourseModel.js';
import Enrollment from '../../enrollments/models/EnrollmentModel.js';
import AppError from '../../../utils/AppError.js';

export class LessonStreamingService {
  /**
   * Securely retrieve lesson video stream data
   * @param {string} lessonId
   * @param {Object} user - The authenticated user object (optional for public previews)
   */
  static async getLessonStream(lessonId, user) {
    // 1. Fetch Lesson (Soft delete handled by plugin automatically)
    const lesson = await Lesson.findById(lessonId).populate('module');
    
    if (!lesson) {
      throw new AppError('Lesson not found', 404);
    }

    // 2. Check Public Access (Preview)
    if (lesson.video && lesson.video.isPreview) {
      return this.formatStreamResponse(lesson);
    }

    // 3. Require Authentication for non-preview content
    if (!user) {
      throw new AppError('Authentication required to view this lesson', 401);
    }

    // 4. Admin Access
    if (user.role === 'admin') {
      return this.formatStreamResponse(lesson);
    }

    // Resolve Course ID from Lesson -> Module -> Course
    // Note: Handling potential structure where module might link to course or learningPath
    const courseId = lesson.module?.course || lesson.module?.learningPath; 
    
    if (!courseId) {
      // Fallback: If lesson doesn't link to a course context, check if user created the lesson
      if (lesson.createdBy && lesson.createdBy.toString() === user._id.toString()) {
        return this.formatStreamResponse(lesson);
      }
      throw new AppError('Course context not found for this lesson', 404);
    }

    // 5. Instructor (Owner) Access
    const course = await Course.findById(courseId).select('createdBy');
    if (course && course.createdBy.toString() === user._id.toString()) {
      return this.formatStreamResponse(lesson);
    }

    // 6. Enrolled Student Access
    const enrollment = await Enrollment.findOne({
      student: user._id,
      course: courseId,
      deletedAt: null
    });

    if (enrollment) {
      return this.formatStreamResponse(lesson);
    }

    // 7. Access Denied
    throw new AppError('You must be enrolled in this course to view this lesson', 403);
  }

  /**
   * Format the response object
   */
  static formatStreamResponse(lesson) {
    const { video } = lesson;
    let embedUrl = video.url;

    // Simple YouTube Embed transformation
    if (video.provider === 'youtube' && video.url) {
      const videoIdMatch = video.url.match(/(?:youtu\.be\/|youtube\.com\/(?:.*v=|.*\/)([^#&?]*))/);
      if (videoIdMatch && videoIdMatch[1]) {
        embedUrl = `https://www.youtube.com/embed/${videoIdMatch[1]}`;
      }
    }

    // For internal videos, this would be where we generate a signed URL (e.g., AWS CloudFront)
    if (video.provider === 'internal' && video.storageKey) {
      // Placeholder for signed URL generation logic
      // embedUrl = await generateSignedUrl(video.storageKey);
      embedUrl = `/api/v2/videos/${video.storageKey}`; 
    }

    return {
      provider: video.provider,
      embedUrl,
      message: 'Stream access granted'
    };
  }
}