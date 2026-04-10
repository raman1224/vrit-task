import { create } from 'zustand';
import { User, Post, LocalPost } from '@/types';

interface UserStore {
  users: User[];
  posts: Post[];
  localPosts: LocalPost[];
  apiIsLoading: boolean;
  apiError: string | null;
  
  setUsers: (users: User[]) => void;
  setPosts: (posts: Post[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  addLocalPost: (post: LocalPost) => void;
  loadLocalPosts: () => void;
}

export const useUserStore = create<UserStore>((set, get) => ({
  users: [],
  posts: [],
  localPosts: [],
  apiIsLoading: false,
  apiError: null,

  setUsers: (users) => set({ users }),
  setPosts: (posts) => set({ posts }),
  setLoading: (apiIsLoading) => set({ apiIsLoading }),
  setError: (apiError) => set({ apiError }),

  addLocalPost: (post) => {
    const updated = [post, ...get().localPosts];
    
    // Save in localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('localPosts', JSON.stringify(updated));
    }
    set({ localPosts: updated });
  },

  loadLocalPosts: () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('localPosts');
      if (stored) {
        set({ localPosts: JSON.parse(stored) });
      }
    }
  }
}));