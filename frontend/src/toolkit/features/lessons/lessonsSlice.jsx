import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  lessons: [],
  selectedLesson: null,
  loading: false,
  error: null,
  totalCount: 0,
};

const lessonsSlice = createSlice({
  name: 'lessons',
  initialState,
  reducers: {
    // Fetch lessons
    fetchLessonsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchLessonsSuccess: (state, action) => {
      state.loading = false;
      state.lessons = action.payload.lessons || [];
      state.totalCount = action.payload.totalCount || action.payload.lessons?.length || 0;
      state.error = null;
    },
    fetchLessonsError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch single lesson
    fetchLessonStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchLessonSuccess: (state, action) => {
      state.loading = false;
      state.selectedLesson = action.payload;
      state.error = null;
    },
    fetchLessonError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Create lesson
    createLessonStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    createLessonSuccess: (state, action) => {
      state.loading = false;
      state.lessons.push(action.payload);
      state.totalCount += 1;
      state.error = null;
    },
    createLessonError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update lesson
    updateLessonStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    updateLessonSuccess: (state, action) => {
      state.loading = false;
      const index = state.lessons.findIndex((l) => l._id === action.payload._id);
      if (index !== -1) {
        state.lessons[index] = action.payload;
      }
      if (state.selectedLesson?._id === action.payload._id) {
        state.selectedLesson = action.payload;
      }
      state.error = null;
    },
    updateLessonError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Delete lesson
    deleteLessonStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    deleteLessonSuccess: (state, action) => {
      state.loading = false;
      state.lessons = state.lessons.filter((l) => l._id !== action.payload);
      state.totalCount -= 1;
      if (state.selectedLesson?._id === action.payload) {
        state.selectedLesson = null;
      }
      state.error = null;
    },
    deleteLessonError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Clear state
    clearLessons: (state) => {
      state.lessons = [];
      state.selectedLesson = null;
      state.error = null;
    },

    clearLessonError: (state) => {
      state.error = null;
    },
  },
});

export const {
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
  clearLessons,
  clearLessonError,
} = lessonsSlice.actions;

export default lessonsSlice.reducer;
