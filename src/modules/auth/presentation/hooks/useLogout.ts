import { useLoadingStore } from '../stores/loadingStore';
import { AuthViewModel } from '../view-models/AuthViewModel';

export function useLogout() {
  const isLoading = useLoadingStore((s) => s.isLoading);

  const logout = async () => {
    return AuthViewModel.logout();
  };

  return {
    logout,
    isLoading,
  };
}
