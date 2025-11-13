import { create } from 'zustand';
import axios from 'axios';

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface PostStore {
  posts: Post[];
  loading: boolean;
  error: string | null;
  // Actions
  fetchPosts: () => Promise<void>;
  fetchPost: (id: number) => Promise<Post | null>;
  createPost: (title: string, body: string, userId: number) => Promise<void>;
  updatePost: (id: number, title: string, body: string) => Promise<void>;
  deletePost: (id: number) => Promise<void>;
  clearError: () => void;
}

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const usePostStore = create<PostStore>((set, get) => ({
  posts: [],
  loading: false,
  error: null,

  fetchPosts: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get<Post[]>(`${API_BASE_URL}/posts`);
      set({ posts: response.data, loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch posts';
      set({ error: errorMessage, loading: false });
    }
  },

  fetchPost: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get<Post>(`${API_BASE_URL}/posts/${id}`);
      set({ loading: false });
      return response.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch post';
      set({ error: errorMessage, loading: false });
      return null;
    }
  },

  createPost: async (title: string, body: string, userId: number) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post<Post>(`${API_BASE_URL}/posts`, {
        title,
        body,
        userId,
      });
      // JSONPlaceholder returns the created post with a new ID
      set((state) => ({
        posts: [response.data, ...state.posts],
        loading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create post';
      set({ error: errorMessage, loading: false });
      throw error;
    }
  },

  updatePost: async (id: number, title: string, body: string) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.put<Post>(`${API_BASE_URL}/posts/${id}`, {
        id,
        title,
        body,
        userId: 1, // JSONPlaceholder requires userId
      });
      set((state) => ({
        posts: state.posts.map((post) =>
          post.id === id ? response.data : post
        ),
        loading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update post';
      set({ error: errorMessage, loading: false });
      throw error;
    }
  },

  deletePost: async (id: number) => {
    set({ loading: true, error: null });
    try {
      await axios.delete(`${API_BASE_URL}/posts/${id}`);
      set((state) => ({
        posts: state.posts.filter((post) => post.id !== id),
        loading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete post';
      set({ error: errorMessage, loading: false });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));

