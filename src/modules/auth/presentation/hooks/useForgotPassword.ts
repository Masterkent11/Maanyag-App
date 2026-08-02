import { useAuthStore } from '../stores/authStore';
import { useLoadingStore } from '../stores/loadingStore';
import { AuthViewModel } from '../view-models/AuthViewModel';

export function useForgotPassword() {
  const isLoading = useLoadingStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const requestReset = async (email: string) => {
    return AuthViewModel.forgotPassword(email);
  };

  return {
    requestReset,
    isLoading,
    error,
  };
}
