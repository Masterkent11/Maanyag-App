import { useAuthStore } from '../stores/authStore';
import { useLoadingStore } from '../stores/loadingStore';
import { AuthViewModel } from '../view-models/AuthViewModel';

export function useGoogleAuth() {
  const isLoading = useLoadingStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const signInWithGoogle = async () => {
    return AuthViewModel.googleLogin();
  };

  return {
    signInWithGoogle,
    isLoading,
    error,
  };
}
