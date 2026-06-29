import { create } from 'zustand';
import { pb } from '../lib/pb';
import type { User } from '../types';

interface AuthState {
  user:    User | null;
  isAuth:  boolean;
  login:   (email: string, password: string) => Promise<void>;
  register:(data: { username: string; email: string; password: string; passwordConfirm: string }) => Promise<void>;
  logout:  () => void;
}

export const useAuthStore = create<AuthState>((set) => {
  pb.authStore.onChange((token, record) => {
    set({ user: record as User | null, isAuth: !!token });
  });

  return {
    user:   pb.authStore.record as User | null,
    isAuth: pb.authStore.isValid,

    login: async (email, password) => {
      const auth = await pb.collection('users').authWithPassword<User>(email, password);
      set({ user: auth.record, isAuth: true });
    },

    register: async ({ username, email, password, passwordConfirm }) => {
      await pb.collection('users').create<User>({
        username, email, password, passwordConfirm,
        name:     username,
        level:    1,
        xp:       0,
        verified: false,
      });
      const auth = await pb.collection('users').authWithPassword<User>(email, password);
      set({ user: auth.record, isAuth: true });
    },

    logout: () => {
      pb.authStore.clear();
      set({ user: null, isAuth: false });
    },
  };
});
