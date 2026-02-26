import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  modules: [],
  selectedModule: null,
  loading: false,
  error: null,
  totalCount: 0,
};

const modulesSlice = createSlice({
  name: 'modules',
  initialState,
  reducers: {
    // Fetch modules
    fetchModulesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchModulesSuccess: (state, action) => {
      state.loading = false;
      state.modules = action.payload.modules || [];
      state.totalCount = action.payload.totalCount || action.payload.modules?.length || 0;
      state.error = null;
    },
    fetchModulesError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch single module
    fetchModuleStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchModuleSuccess: (state, action) => {
      state.loading = false;
      state.selectedModule = action.payload;
      state.error = null;
    },
    fetchModuleError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Create module
    createModuleStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    createModuleSuccess: (state, action) => {
      state.loading = false;
      state.modules.push(action.payload);
      state.totalCount += 1;
      state.error = null;
    },
    createModuleError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update module
    updateModuleStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    updateModuleSuccess: (state, action) => {
      state.loading = false;
      const index = state.modules.findIndex((m) => m._id === action.payload._id);
      if (index !== -1) {
        state.modules[index] = action.payload;
      }
      if (state.selectedModule?._id === action.payload._id) {
        state.selectedModule = action.payload;
      }
      state.error = null;
    },
    updateModuleError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Delete module
    deleteModuleStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    deleteModuleSuccess: (state, action) => {
      state.loading = false;
      state.modules = state.modules.filter((m) => m._id !== action.payload);
      state.totalCount -= 1;
      if (state.selectedModule?._id === action.payload) {
        state.selectedModule = null;
      }
      state.error = null;
    },
    deleteModuleError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Clear state
    clearModules: (state) => {
      state.modules = [];
      state.selectedModule = null;
      state.error = null;
    },

    clearModuleError: (state) => {
      state.error = null;
    },
  },
});

export const {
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
  clearModules,
  clearModuleError,
} = modulesSlice.actions;

export default modulesSlice.reducer;
