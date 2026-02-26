import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchCourses } from './fetchCourses';
import { Course } from './types';
import { RequestStatus } from './request';

interface CourseState {
  list: Course[];
  total: number;
  status: RequestStatus;
  error: string | null;
}

const initialState: CourseState = {
  list: [],
  total: 0,
  status: 'idle',
  error: null,
};

const courseSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    clearCourses: () => initialState,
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
        state.error = action.payload as string;
      });
  },
});

export const { clearCourses } = courseSlice.actions;
export default courseSlice.reducer;