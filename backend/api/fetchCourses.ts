import { createAsyncThunk } from '@reduxjs/toolkit';
import { courseApi } from './courseApi';
import { CourseFilter, CourseListResponse } from './types';
import { normalizeError } from './error';

export const fetchCourses = createAsyncThunk<CourseListResponse, CourseFilter>(
  'courses/fetchCourses',
  async (filters, { rejectWithValue }) => {
    try {
      const data = await courseApi.getAll(filters);
      return data;
    } catch (error: unknown) {
      const message = normalizeError(error);
      return rejectWithValue(message);
    }
  }
);