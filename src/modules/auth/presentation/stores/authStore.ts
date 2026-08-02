import { create } from 'zustand';
import { AuthUser } from '../../domain/entities/AuthUser';
import { AuthStatus } from '../../domain/enums/AuthStatus';

interface AuthStoreState {
  user: AuthUser | null;
  status: AuthStatus;
  error: string | null;
  setUser: (user: AuthUser | null) => void;
  setStatus: (status: AuthStatus) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthStoreState>((set) => ({
  user: null,
  status: AuthStatus.INITIALIZING,
  error: null,
  setUser: (user) => set({ user }),
  setStatus: (status) => set({ status }),
  setError: (error) => set({ error }),
  reset: () => set({ user: null, status: AuthStatus.UNAUTHENTICATED, error: null }),
}));
