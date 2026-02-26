import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  progressList: [],
  selectedProgress: null,
  stats: {
    total: 0,
    completed: 0,
    inProgress: 0,
    notStarted: 0,
    averagePercentage: 0,
  },
  loading: false,
  error: null,
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    // Fetch user progress
    fetchProgressStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchProgressSuccess: (state, action) => {
      state.loading = false;
      state.progressList = action.payload.progress || [];
      state.stats = action.payload.stats || {};
      state.error = null;
    },
    fetchProgressError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch progress for learning path
    fetchPathProgressStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchPathProgressSuccess: (state, action) => {
      state.loading = false;
      state.selectedProgress = action.payload;
      state.error = null;
    },
    fetchPathProgressError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch progress for resource
    fetchResourceProgressStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchResourceProgressSuccess: (state, action) => {
      state.loading = false;
      state.selectedProgress = action.payload;
      state.error = null;
    },
    fetchResourceProgressError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update progress
    updateProgressStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    updateProgressSuccess: (state, action) => {
      state.loading = false;
      const index = state.progressList.findIndex(
        (p) => p._id === action.payload._id
      );
      if (index !== -1) {
        state.progressList[index] = action.payload;
      } else {
        state.progressList.push(action.payload);
      }
      state.error = null;
    },
    updateProgressError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Complete resource
    completeResourceStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    completeResourceSuccess: (state, action) => {
      state.loading = false;
      const index = state.progressList.findIndex(
        (p) => p._id === action.payload._id
      );
      if (index !== -1) {
        state.progressList[index] = action.payload;
      }
      // Update stats
      if (action.payload.status === 'completed') {
        state.stats.completed += 1;
        if (action.payload.status !== 'completed') {
          state.stats.inProgress -= 1;
        }
      }
      state.error = null;
    },
    completeResourceError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Reset progress
    resetProgressStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    resetProgressSuccess: (state, action) => {
      state.loading = false;
      const index = state.progressList.findIndex(
        (p) => p._id === action.payload._id
      );
      if (index !== -1) {
        state.progressList[index] = action.payload;
      }
      state.error = null;
    },
    resetProgressError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update stats manually
    setStats: (state, action) => {
      state.stats = action.payload;
    },

    // Clear state
    clearProgress: (state) => {
      state.progressList = [];
      state.selectedProgress = null;
      state.stats = {
        total: 0,
        completed: 0,
        inProgress: 0,
        notStarted: 0,
        averagePercentage: 0,
      };
      state.error = null;
    },

    clearProgressError: (state) => {
      state.error = null;
    },
  },
});

export const {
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
  clearProgress,
  clearProgressError,
} = progressSlice.actions;

export default progressSlice.reducer;
