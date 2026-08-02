import { useAuthStore } from '../stores/authStore';
import { useLoadingStore } from '../stores/loadingStore';
import { VerificationViewModel } from '../view-models/VerificationViewModel';

export function useVerification() {
  const isLoading = useLoadingStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const verifyOtp = async (email: string, code: string, type: 'signup' | 'recovery' | 'magiclink') => {
    return VerificationViewModel.verifyOtp(email, code, type);
  };

  const resendOtp = async (email: string, type: 'signup' | 'recovery') => {
    return VerificationViewModel.resendOtp(email, type);
  };

  return {
    verifyOtp,
    resendOtp,
    isLoading,
    error,
  };
}
