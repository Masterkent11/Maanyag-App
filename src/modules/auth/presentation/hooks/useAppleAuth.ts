import { useAuthStore } from '../stores/authStore';
import { useLoadingStore } from '../stores/loadingStore';
import { AuthViewModel } from '../view-models/AuthViewModel';

export function useAppleAuth() {
  const isLoading = useLoadingStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const signInWithApple = async () => {
    return AuthViewModel.appleLogin();
  };

  return {
    signInWithApple,
    isLoading,
    error,
  };
}
