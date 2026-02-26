import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { courseService } from '../../../features/courses/services/courseService';

// Async Thunk: Handles the lifecycle of the request
// Note: In a stricter FSD, the service might also move to 'shared/api' or 'entities/course/api'
// depending on if it contains business logic (Feature) or just data fetching (Entity/Shared).
// For now, we keep the service in features as it likely contains business logic.
export const fetchCourses = createAsyncThunk(
  'courses/fetchAll',
  async (filters, { rejectWithValue }) => {
    try {
      return await courseService.fetchCourses(filters);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  list: [],
  total: 0,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const courseSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    clearCourses: (state) => {
      state.list = [];
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { clearCourses } = courseSlice.actions;
export default courseSlice.reducer;