import { create } from 'zustand';

export const usePostsStore = create((set) => ({
  posts: [],
  isLoading: true,
  fetchPosts: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch('/api/posts');
      const data = await res.json();
      set({ posts: data, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  }
}));
