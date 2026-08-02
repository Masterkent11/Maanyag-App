import { create } from 'zustand';
import { User } from '../domain/User';
import { AuthService } from '../services/AuthService';
import { logger } from '../../../core/logger';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  initializeAuth: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string, name?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (updates: Partial<{ displayName: string; avatarUrl: string; currency: string; language: string }>) => Promise<void>;
  signOut: () => Promise<void>;
  openAuthModal: () => void;
  closeAuthModal: () => void;
}

export const useAuth = create<AuthState>((set, get) => ({
  user: null,
  isLoading: true,
  isAuthModalOpen: false,

  initializeAuth: async () => {
    try {
      set({ isLoading: true });
      const user = await AuthService.getCurrentUser();
      set({ user, isLoading: false });
    } catch (err) {
      logger.error('Failed initializing auth session', err);
      const fallbackUser = await AuthService.getOrCreateAnonymousUser();
      set({ user: fallbackUser, isLoading: false });
    }
  },

  signInWithEmail: async (email: string, pass: string) => {
    set({ isLoading: true });
    try {
      const user = await AuthService.signInWithEmail(email, pass);
      set({ user, isLoading: false, isAuthModalOpen: false });
    } catch (err) {
      set({ isLoading: false });
      throw err;
    }
  },

  signUpWithEmail: async (email: string, pass: string, name?: string) => {
    set({ isLoading: true });
    try {
      const user = await AuthService.signUpWithEmail(email, pass, name);
      set({ user, isLoading: false, isAuthModalOpen: false });
    } catch (err) {
      set({ isLoading: false });
      throw err;
    }
  },

  signInWithGoogle: async () => {
    set({ isLoading: true });
    try {
      const user = await AuthService.signInWithGoogle();
      if (user) {
        set({ user, isLoading: false, isAuthModalOpen: false });
      } else {
        set({ isLoading: false });
      }
    } catch (err) {
      set({ isLoading: false });
      throw err;
    }
  },

  resetPassword: async (email: string) => {
    await AuthService.resetPassword(email);
  },

  updateProfile: async (updates) => {
    const currentUser = get().user;
    if (!currentUser) return;
    const updatedUser = await AuthService.updateProfile(currentUser.id, updates);
    set({ user: updatedUser });
  },

  signOut: async () => {
    set({ isLoading: true });
    const user = await AuthService.signOut();
    set({ user, isLoading: false });
  },

  openAuthModal: () => set({ isAuthModalOpen: true }),
  closeAuthModal: () => set({ isAuthModalOpen: false }),
}));
