import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
});

const api = {
  getPosts: () => apiClient.get('/posts'),
  getUsers: () => apiClient.get('/users'),
  getUserById: (id) => apiClient.get(`/users/${id}`),
  getCommentsByPostId: (postId) => apiClient.get(`/posts/${postId}/comments`),
};

export default api;