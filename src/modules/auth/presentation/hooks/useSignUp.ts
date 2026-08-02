import { useAuthStore } from '../stores/authStore';
import { useLoadingStore } from '../stores/loadingStore';
import { AuthViewModel } from '../view-models/AuthViewModel';

export function useSignUp() {
  const isLoading = useLoadingStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const signUp = async (fullName: string, email: string, pass: string) => {
    return AuthViewModel.signUp(fullName, email, pass);
  };

  return {
    signUp,
    isLoading,
    error,
  };
}
