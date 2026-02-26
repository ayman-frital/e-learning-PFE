import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { toast } from 'react-toastify';
import moduleService from '../services/moduleService';
import {
  fetchModulesStart,
  fetchModulesSuccess,
  fetchModulesError,
  fetchModuleStart,
  fetchModuleSuccess,
  fetchModuleError,
  createModuleStart,
  createModuleSuccess,
  createModuleError,
  updateModuleStart,
  updateModuleSuccess,
  updateModuleError,
  deleteModuleStart,
  deleteModuleSuccess,
  deleteModuleError,
  clearModuleError,
} from '../toolkit/features/modules/modulesSlice';

/**
 * Custom hook for managing modules
 * Provides methods to fetch, create, update, delete modules
 */
export const useModules = () => {
  const dispatch = useDispatch();
  const { modules, selectedModule, loading, error, totalCount } = useSelector(
    (state) => state.modules
  );

  /**
   * Fetch all modules for a learning path
   */
  const fetchModulesByPath = useCallback(
    async (pathId) => {
      dispatch(fetchModulesStart());
      try {
        const data = await moduleService.getModulesByPath(pathId);
        dispatch(fetchModulesSuccess({ modules: data, totalCount: data.length }));
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to fetch modules';
        dispatch(fetchModulesError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Fetch a single module by ID
   */
  const fetchModule = useCallback(
    async (moduleId) => {
      dispatch(fetchModuleStart());
      try {
        const data = await moduleService.getModuleById(moduleId);
        dispatch(fetchModuleSuccess(data));
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to fetch module';
        dispatch(fetchModuleError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Create a new module
   */
  const createModule = useCallback(
    async (pathId, moduleData) => {
      dispatch(createModuleStart());
      try {
        const data = await moduleService.createModule(pathId, moduleData);
        dispatch(createModuleSuccess(data));
        toast.success('Module created successfully!');
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to create module';
        dispatch(createModuleError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Update an existing module
   */
  const updateModule = useCallback(
    async (moduleId, moduleData) => {
      dispatch(updateModuleStart());
      try {
        const data = await moduleService.updateModule(moduleId, moduleData);
        dispatch(updateModuleSuccess(data));
        toast.success('Module updated successfully!');
        return data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to update module';
        dispatch(updateModuleError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Delete a module
   */
  const deleteModule = useCallback(
    async (moduleId) => {
      dispatch(deleteModuleStart());
      try {
        await moduleService.deleteModule(moduleId);
        dispatch(deleteModuleSuccess(moduleId));
        toast.success('Module deleted successfully!');
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to delete module';
        dispatch(deleteModuleError(errorMsg));
        toast.error(errorMsg);
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Reorder modules
   */
  const reorderModules = useCallback(
    async (pathId, moduleIds) => {
      try {
        await moduleService.reorderModules(pathId, moduleIds);
        toast.success('Modules reordered successfully!');
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to reorder modules';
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
    dispatch(clearModuleError());
  }, [dispatch]);

  return {
    modules,
    selectedModule,
    loading,
    error,
    totalCount,
    fetchModulesByPath,
    fetchModule,
    createModule,
    updateModule,
    deleteModule,
    reorderModules,
    clearError,
  };
};

export default useModules;
