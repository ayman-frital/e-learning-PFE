import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { toast } from 'react-toastify';
import lessonService from '../services/lessonService';
import {
  fetchLessonsStart,
  fetchLessonsSuccess,
  fetchLessonsError,
  fetchLessonStart,
  fetchLessonSuccess,
  fetchLessonError,
  createLessonStart,
  createLessonSuccess,
  createLessonError,
  updateLessonStart,
  updateLessonSuccess,
  updateLessonError,
  deleteLessonStart,
  deleteLessonSuccess,
  deleteLessonError,
  clearLessonError,
} from '../toolkit/features/lessons/lessonsSlice';

/**
 * Custom hook for managing lessons
 * Provides methods to fetch, create, update, delete lessons
 */
export const useLessons = () => {
  const dispatch = useDispatch();
  const { lessons, selectedLesson, loading, error, totalCount } = useSelector(
    (state) => state.lessons
  );

  /**
   * Fetch all lessons for a module
   */
  const fetchLessonsByModule = useCallback(
    async (moduleId) => {
      dispatch(fetchLessonsStart());
      try {
        const data = await lessonService.getLessonsByModule(moduleId);
        dispatch(fetchLessonsSuccess({ lessons: data, totalCount: data.length }));
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to fetch lessons';
        dispatch(fetchLessonsError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Fetch lessons for multiple modules (batch)
   */
  const fetchLessonsByModules = useCallback(
    async (moduleIds) => {
      dispatch(fetchLessonsStart());
      try {
        const data = await lessonService.getLessonsByModules(moduleIds);
        dispatch(fetchLessonsSuccess({ lessons: data, totalCount: data.length }));
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to fetch lessons';
        dispatch(fetchLessonsError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Fetch a single lesson by ID
   */
  const fetchLesson = useCallback(
    async (lessonId) => {
      dispatch(fetchLessonStart());
      try {
        const data = await lessonService.getLessonById(lessonId);
        dispatch(fetchLessonSuccess(data));
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to fetch lesson';
        dispatch(fetchLessonError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Create a new lesson
   */
  const createLesson = useCallback(
    async (moduleId, lessonData) => {
      dispatch(createLessonStart());
      try {
        const data = await lessonService.createLesson(moduleId, lessonData);
        dispatch(createLessonSuccess(data));
        toast.success('Lesson created successfully!');
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to create lesson';
        dispatch(createLessonError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Update an existing lesson
   */
  const updateLesson = useCallback(
    async (lessonId, lessonData) => {
      dispatch(updateLessonStart());
      try {
        const data = await lessonService.updateLesson(lessonId, lessonData);
        dispatch(updateLessonSuccess(data));
        toast.success('Lesson updated successfully!');
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to update lesson';
        dispatch(updateLessonError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Delete a lesson
   */
  const deleteLesson = useCallback(
    async (lessonId) => {
      dispatch(deleteLessonStart());
      try {
        await lessonService.deleteLesson(lessonId);
        dispatch(deleteLessonSuccess(lessonId));
        toast.success('Lesson deleted successfully!');
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to delete lesson';
        dispatch(deleteLessonError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Reorder lessons
   */
  const reorderLessons = useCallback(
    async (moduleId, lessonIds) => {
      try {
        await lessonService.reorderLessons(moduleId, lessonIds);
        toast.success('Lessons reordered successfully!');
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to reorder lessons';
        toast.error(errorMsg);
        throw err;
      }
    },
    []
  );

  /**
   * Clear error message
   */
  const clearError = useCallback(() => {
    dispatch(clearLessonError());
  }, [dispatch]);

  return {
    lessons,
    selectedLesson,
    loading,
    error,
    totalCount,
    fetchLessonsByModule,
    fetchLessonsByModules,
    fetchLesson,
    createLesson,
    updateLesson,
    deleteLesson,
    reorderLessons,
    clearError,
  };
};

export default useLessons;
