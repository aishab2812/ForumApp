import { configureStore } from '@reduxjs/toolkit';
import forumReducer from './slices/forumSlice';

const store = configureStore({
  reducer: {
    forum: forumReducer,
  },
});

export default store;