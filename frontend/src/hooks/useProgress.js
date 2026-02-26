import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { toast } from 'react-toastify';
import progressService from '../services/progressService';
import {
  fetchProgressStart,
  fetchProgressSuccess,
  fetchProgressError,
  fetchPathProgressStart,
  fetchPathProgressSuccess,
  fetchPathProgressError,
  fetchResourceProgressStart,
  fetchResourceProgressSuccess,
  fetchResourceProgressError,
  updateProgressStart,
  updateProgressSuccess,
  updateProgressError,
  completeResourceStart,
  completeResourceSuccess,
  completeResourceError,
  resetProgressStart,
  resetProgressSuccess,
  resetProgressError,
  setStats,
  clearProgressError,
} from '../toolkit/features/progress/progressSlice';

/**
 * Custom hook for managing progress
 * Provides methods to fetch and update user learning progress
 */
export const useProgress = () => {
  const dispatch = useDispatch();
  const { progressList, selectedProgress, stats, loading, error } = useSelector(
    (state) => state.progress
  );

  /**
   * Fetch all progress for a user
   */
  const fetchUserProgress = useCallback(
    async (userId, options = {}) => {
      dispatch(fetchProgressStart());
      try {
        const data = await progressService.getUserProgress(userId, options);
        dispatch(fetchProgressSuccess(data));
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to fetch progress';
        dispatch(fetchProgressError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Fetch progress for a learning path
   */
  const fetchPathProgress = useCallback(
    async (userId, pathId) => {
      dispatch(fetchPathProgressStart());
      try {
        const data = await progressService.getLearningPathProgress(userId, pathId);
        dispatch(fetchPathProgressSuccess(data));
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to fetch path progress';
        dispatch(fetchPathProgressError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Fetch progress for a resource
   */
  const fetchResourceProgress = useCallback(
    async (userId, resourceId) => {
      dispatch(fetchResourceProgressStart());
      try {
        const data = await progressService.getResourceProgress(userId, resourceId);
        dispatch(fetchResourceProgressSuccess(data));
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to fetch resource progress';
        dispatch(fetchResourceProgressError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Update progress for a resource
   */
  const updateProgress = useCallback(
    async (userId, resourceId, progressData) => {
      dispatch(updateProgressStart());
      try {
        const data = await progressService.updateProgress(
          userId,
          resourceId,
          progressData
        );
        dispatch(updateProgressSuccess(data));
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to update progress';
        dispatch(updateProgressError(errorMsg));
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Mark a resource as completed
   */
  const completeResource = useCallback(
    async (userId, resourceId) => {
      dispatch(completeResourceStart());
      try {
        const data = await progressService.completeResource(userId, resourceId);
        dispatch(completeResourceSuccess(data));
        toast.success('Resource marked as completed!');
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to complete resource';
        dispatch(completeResourceError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Reset progress for a resource
   */
  const resetProgress = useCallback(
    async (userId, resourceId) => {
      dispatch(resetProgressStart());
      try {
        const data = await progressService.resetProgress(userId, resourceId);
        dispatch(resetProgressSuccess(data));
        toast.success('Progress reset successfully!');
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to reset progress';
        dispatch(resetProgressError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Update stats manually
   */
  const updateStats = useCallback(
    (newStats) => {
      dispatch(setStats(newStats));
    },
    [dispatch]
  );

  /**
   * Clear error message
   */
  const clearError = useCallback(() => {
    dispatch(clearProgressError());
  }, [dispatch]);

  /**
   * Get progress percentage for a specific resource
   */
  const getResourcePercentage = useCallback(
    (resourceId) => {
      const progress = progressList.find((p) => p.resource?._id === resourceId);
      return progress?.percentage || 0;
    },
    [progressList]
  );

  /**
   * Get progress status for a specific resource
   */
  const getResourceStatus = useCallback(
    (resourceId) => {
      const progress = progressList.find((p) => p.resource?._id === resourceId);
      return progress?.status || 'not_started';
    },
    [progressList]
  );

  /**
   * Check if a resource is completed
   */
  const isResourceCompleted = useCallback(
    (resourceId) => {
      const progress = progressList.find((p) => p.resource?._id === resourceId);
      return progress?.status === 'completed';
    },
    [progressList]
  );

  return {
    progressList,
    selectedProgress,
    stats,
    loading,
    error,
    fetchUserProgress,
    fetchPathProgress,
    fetchResourceProgress,
    updateProgress,
    completeResource,
    resetProgress,
    updateStats,
    clearError,
    getResourcePercentage,
    getResourceStatus,
    isResourceCompleted,
  };
};

export default useProgress;
