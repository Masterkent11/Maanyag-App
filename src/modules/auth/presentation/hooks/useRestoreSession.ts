import { useAuthStore } from '../stores/authStore';
import { AuthViewModel } from '../view-models/AuthViewModel';

export function useRestoreSession() {
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);

  const restoreSession = async () => {
    return AuthViewModel.restoreSession();
  };

  return {
    restoreSession,
    status,
    user,
  };
}
