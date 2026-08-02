import { create } from 'zustand';

interface NavigationStoreState {
  pendingVerificationEmail: string;
  verificationType: 'signup' | 'recovery' | 'magiclink';
  countdownSeconds: number;
  passwordVisible: boolean;
  confirmPasswordVisible: boolean;
  setPendingVerification: (email: string, type: 'signup' | 'recovery' | 'magiclink') => void;
  setCountdownSeconds: (seconds: number | ((prev: number) => number)) => void;
  togglePasswordVisible: () => void;
  toggleConfirmPasswordVisible: () => void;
  reset: () => void;
}

export const useNavigationStore = create<NavigationStoreState>((set) => ({
  pendingVerificationEmail: '',
  verificationType: 'signup',
  countdownSeconds: 60,
  passwordVisible: false,
  confirmPasswordVisible: false,
  setPendingVerification: (email, type) => set({ pendingVerificationEmail: email, verificationType: type }),
  setCountdownSeconds: (value) =>
    set((state) => ({
      countdownSeconds: typeof value === 'function' ? value(state.countdownSeconds) : value,
    })),
  togglePasswordVisible: () => set((s) => ({ passwordVisible: !s.passwordVisible })),
  toggleConfirmPasswordVisible: () => set((s) => ({ confirmPasswordVisible: !s.confirmPasswordVisible })),
  reset: () =>
    set({
      pendingVerificationEmail: '',
      verificationType: 'signup',
      countdownSeconds: 60,
      passwordVisible: false,
      confirmPasswordVisible: false,
    }),
}));
