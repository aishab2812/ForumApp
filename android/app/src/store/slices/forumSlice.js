import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/apiClient';

export const fetchPostsAndUsers = createAsyncThunk(
  'forum/fetchPostsAndUsers',
  async () => {
    const [postsRes, usersRes] = await Promise.all([
      api.getPosts(),
      api.getUsers(),
    ]);
    return { posts: postsRes.data, users: usersRes.data };
  }
);

const forumSlice = createSlice({
  name: 'forum',
  initialState: {
    posts: [],
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPostsAndUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPostsAndUsers.fulfilled, (state, action) => {
        state.posts = action.payload.posts;
        state.users = action.payload.users;
        state.loading = false;
      })
      .addCase(fetchPostsAndUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default forumSlice.reducer;