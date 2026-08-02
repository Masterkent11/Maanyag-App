import { useAuthStore } from '../stores/authStore';
import { useLoadingStore } from '../stores/loadingStore';
import { AuthViewModel } from '../view-models/AuthViewModel';

export function useSignIn() {
  const isLoading = useLoadingStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const signIn = async (email: string, pass: string) => {
    return AuthViewModel.signIn(email, pass);
  };

  return {
    signIn,
    isLoading,
    error,
  };
}
