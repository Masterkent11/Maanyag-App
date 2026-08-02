import { useAuthStore } from '../../../modules/auth/presentation/stores/authStore';
import { useLoadingStore } from '../../../modules/auth/presentation/stores/loadingStore';
import { AuthViewModel } from '../../../modules/auth/presentation/view-models/AuthViewModel';

export interface LegacyUser {
  id: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
  currency?: string;
  isAnonymous?: boolean;
}

export interface LegacyAuthState {
  user: LegacyUser | null;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  initializeAuth: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string, name?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (updates?: any) => Promise<void>;
  signOut: () => Promise<void>;
  openAuthModal: () => void;
  closeAuthModal: () => void;
}

export function useAuth<T = LegacyAuthState>(selector?: (state: LegacyAuthState) => T): T {
  const user = useAuthStore((s) => s.user);
  const isLoading = useLoadingStore((s) => s.isLoading);

  const state: LegacyAuthState = {
    user: user
      ? {
          id: user.id,
          email: user.email,
          displayName: user.displayName,
          avatarUrl: user.avatarUrl,
          currency: user.currency,
          isAnonymous: false,
        }
      : null,
    isLoading,
    isAuthModalOpen: false,
    initializeAuth: async () => {
      await AuthViewModel.restoreSession();
    },
    signInWithEmail: async (email: string, pass: string) => {
      await AuthViewModel.signIn(email, pass);
    },
    signUpWithEmail: async (email: string, pass: string, name?: string) => {
      await AuthViewModel.signUp(name || '', email, pass);
    },
    signInWithGoogle: async () => {
      await AuthViewModel.googleLogin();
    },
    resetPassword: async (email: string) => {
      await AuthViewModel.forgotPassword(email);
    },
    updateProfile: async () => {},
    signOut: async () => {
      await AuthViewModel.logout();
    },
    openAuthModal: () => {},
    closeAuthModal: () => {},
  };

  if (typeof selector === 'function') {
    return selector(state);
  }

  return state as unknown as T;
}
