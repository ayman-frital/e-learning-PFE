import { configureStore } from '@reduxjs/toolkit';
import authReducer from "./features/auth/authSlice";
import modulesReducer from "./features/modules/modulesSlice";
import lessonsReducer from "./features/lessons/lessonsSlice";
import progressReducer from "./features/progress/progressSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    modules: modulesReducer,
    lessons: lessonsReducer,
    progress: progressReducer,
  },
});