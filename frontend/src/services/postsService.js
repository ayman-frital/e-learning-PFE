import apiClient from '../utils/apiClient';
import { handleAPIError } from '../utils/errorHandler';

const postsService = {
  /**
   * Get all posts
   */
  getAllPosts: async () => {
    try {
      const response = await apiClient.get('/posts');
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  /**
   * Get a single post by ID
   */
  getPostById: async (postId) => {
    try {
      const response = await apiClient.get(`/posts/${postId}`);
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  /**
   * Get comments for a post
   */
  getPostComments: async (postId) => {
    try {
      const response = await apiClient.get(`/posts/${postId}/comments`);
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  /**
   * Create a new post with optional image
   */
  createPost: async (postData) => {
    try {
      // If there's an image file, use FormData
      if (postData.image) {
        const formData = new FormData();
        formData.append('title', postData.title || '');
        formData.append('text', postData.text);
        formData.append('image', postData.image);
        
        const response = await apiClient.post('/posts/create-post', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        return response.data;
      } else {
        // No image, send as JSON
        const response = await apiClient.post('/posts/create-post', {
          title: postData.title || '',
          text: postData.text,
        });
        return response.data;
      }
    } catch (error) {
      throw handleAPIError(error, { showToast: true });
    }
  },

  /**
   * Like a post
   */
  likePost: async (postId) => {
    try {
      const response = await apiClient.put(`/posts/like/${postId}`);
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  /**
   * Add a comment to a post
   */
  addComment: async (postId, commentText) => {
    try {
      const response = await apiClient.post(`/posts/comment/${postId}`, {
        text: commentText,
      });
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: true });
    }
  },

  /**
   * Delete a post
   */
  deletePost: async (postId) => {
    try {
      const response = await apiClient.delete(`/posts/${postId}`);
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: true });
    }
  },

  /**
   * Delete a comment
   */
  deleteComment: async (postId, commentId) => {
    try {
      const response = await apiClient.delete(
        `/posts/comment/${postId}/${commentId}`
      );
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: true });
    }
  },

  /**
   * Delete a reply to a comment
   */
  deleteReply: async (postId, commentId, replyId) => {
    try {
      const response = await apiClient.delete(
        `/posts/comment/${postId}/${commentId}/reply/${replyId}`
      );
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: true });
    }
  },

  /**
   * Like a comment
   */
  likeComment: async (postId, commentId) => {
    try {
      const response = await apiClient.put(
        `/posts/comment/like/${postId}/${commentId}`
      );
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: false });
    }
  },

  /**
   * Add a reply to a comment
   */
  addReply: async (postId, commentId, replyText) => {
    try {
      const response = await apiClient.post(
        `/posts/comment/reply/${postId}/${commentId}`,
        { text: replyText }
      );
      return response.data;
    } catch (error) {
      throw handleAPIError(error, { showToast: true });
    }
  },
};

export default postsService;
