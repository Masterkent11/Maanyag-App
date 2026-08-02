import { authContainer } from '../../composition/AuthContainer';
import { AuthStatus } from '../../domain/enums/AuthStatus';
import { useAuthStore } from '../stores/authStore';
import { useSessionStore } from '../stores/sessionStore';
import { useLoadingStore } from '../stores/loadingStore';

export class VerificationViewModel {
  public static async verifyOtp(
    email: string,
    code: string,
    type: 'signup' | 'recovery' | 'magiclink'
  ): Promise<boolean> {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    const { setUser, setStatus, setError } = useAuthStore.getState();
    const { setSession } = useSessionStore.getState();

    startLoading('Verifying code...');
    setError(null);

    const result = await authContainer.verifyOTPUseCase.execute(email, code, type);
    stopLoading();

    if (result.isFailure) {
      setError(result.getError().message);
      return false;
    }

    const session = result.getValue();
    setSession(session);
    setUser(session.user);
    setStatus(AuthStatus.AUTHENTICATED);
    return true;
  }

  public static async resendOtp(email: string, type: 'signup' | 'recovery'): Promise<boolean> {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    const { setError } = useAuthStore.getState();

    startLoading('Sending new code...');
    setError(null);

    const result = await authContainer.resendOTPUseCase.execute(email, type);
    stopLoading();

    if (result.isFailure) {
      setError(result.getError().message);
      return false;
    }

    return true;
  }
}
