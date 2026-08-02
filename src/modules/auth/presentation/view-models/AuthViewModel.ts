import { authContainer } from '../../composition/AuthContainer';
import { AuthStatus } from '../../domain/enums/AuthStatus';
import { useAuthStore } from '../stores/authStore';
import { useSessionStore } from '../stores/sessionStore';
import { useLoadingStore } from '../stores/loadingStore';

export class AuthViewModel {
  public static async signIn(email: string, pass: string): Promise<boolean> {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    const { setUser, setStatus, setError } = useAuthStore.getState();
    const { setSession } = useSessionStore.getState();

    startLoading('Signing in...');
    setError(null);

    const result = await authContainer.signInUseCase.execute(email, pass);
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

  public static async signUp(
    fullName: string,
    email: string,
    pass: string
  ): Promise<{ success: boolean; requiresVerification: boolean }> {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    const { setUser, setStatus, setError } = useAuthStore.getState();
    const { setSession } = useSessionStore.getState();

    startLoading('Creating account...');
    setError(null);

    const result = await authContainer.signUpUseCase.execute(fullName, email, pass);
    stopLoading();

    if (result.isFailure) {
      setError(result.getError().message);
      return { success: false, requiresVerification: false };
    }

    const val = result.getValue();
    if ('accessToken' in val) {
      setSession(val);
      setUser(val.user);
      setStatus(AuthStatus.AUTHENTICATED);
      return { success: true, requiresVerification: false };
    }

    setStatus(AuthStatus.VERIFICATION_REQUIRED);
    return { success: true, requiresVerification: true };
  }

  public static async googleLogin(): Promise<boolean> {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    const { setUser, setStatus, setError } = useAuthStore.getState();
    const { setSession } = useSessionStore.getState();

    startLoading('Connecting Google...');
    setError(null);

    const result = await authContainer.googleLoginUseCase.execute();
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

  public static async appleLogin(): Promise<boolean> {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    const { setUser, setStatus, setError } = useAuthStore.getState();
    const { setSession } = useSessionStore.getState();

    startLoading('Connecting Apple...');
    setError(null);

    const result = await authContainer.appleLoginUseCase.execute();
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

  public static async forgotPassword(email: string): Promise<boolean> {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    const { setError } = useAuthStore.getState();

    startLoading('Sending reset link...');
    setError(null);

    const result = await authContainer.forgotPasswordUseCase.execute(email);
    stopLoading();

    if (result.isFailure) {
      setError(result.getError().message);
      return false;
    }

    return true;
  }

  public static async logout(): Promise<void> {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    const { reset: resetAuth } = useAuthStore.getState();
    const { clearSession } = useSessionStore.getState();

    startLoading('Signing out...');
    await authContainer.logoutUseCase.execute();
    clearSession();
    resetAuth();
    stopLoading();
  }

  public static async restoreSession(): Promise<AuthStatus> {
    const { setUser, setStatus } = useAuthStore.getState();
    const { setSession } = useSessionStore.getState();

    setStatus(AuthStatus.INITIALIZING);

    const onboardingResult = await authContainer.checkOnboardingStatusUseCase.execute();
    const isCompleted = onboardingResult.isSuccess ? onboardingResult.getValue() : false;

    const sessionResult = await authContainer.restoreSessionUseCase.execute();

    if (sessionResult.isSuccess && sessionResult.getValue()) {
      const session = sessionResult.getValue()!;
      setSession(session);
      setUser(session.user);
      setStatus(AuthStatus.AUTHENTICATED);
      return AuthStatus.AUTHENTICATED;
    }

    if (!isCompleted) {
      setStatus(AuthStatus.ONBOARDING_REQUIRED);
      return AuthStatus.ONBOARDING_REQUIRED;
    }

    setStatus(AuthStatus.UNAUTHENTICATED);
    return AuthStatus.UNAUTHENTICATED;
  }
}
