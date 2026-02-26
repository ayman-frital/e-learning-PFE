import { useState, useEffect, useCallback } from 'react';
import progressService from '../services/progressService';
import { toast } from 'react-toastify';

export const useLessonProgress = (pathId) => {
  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProgress = useCallback(async () => {
    if (!pathId) return;
    try {
      setLoading(true);
      const data = await progressService.getPathProgress(pathId);
      setProgressData(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to load progress');
    } finally {
      setLoading(false);
    }
  }, [pathId]);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  const markComplete = async (lessonId, moduleId) => {
    try {
      await progressService.markLessonComplete(lessonId, moduleId, pathId);
      await fetchProgress();
      toast.success('Lesson completed!');
    } catch (err) {
      toast.error('Failed to save progress');
      console.error(err);
    }
  };

  return {
    progressData,
    loading,
    error,
    markComplete,
    refreshProgress: fetchProgress
  };
};