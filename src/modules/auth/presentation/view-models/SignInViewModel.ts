import { authContainer } from '../../composition/AuthContainer';
import { useGuestStore } from '../stores/guestStore';
import { AuthViewModel } from './AuthViewModel';

export class SignInViewModel {
  public static async submitSignIn(email: string, pass: string): Promise<boolean> {
    authContainer.analyticsService.trackEvent('submit_sign_in');
    const success = await AuthViewModel.signIn(email, pass);
    if (success) {
      await this.handlePostAuthSuccess();
      return true;
    }
    return false;
  }

  public static async submitGoogleSignIn(): Promise<boolean> {
    authContainer.analyticsService.trackEvent('submit_google_sign_in');
    const success = await AuthViewModel.googleLogin();
    if (success) {
      await this.handlePostAuthSuccess();
      return true;
    }
    return false;
  }

  public static async submitAppleSignIn(): Promise<boolean> {
    authContainer.analyticsService.trackEvent('submit_apple_sign_in');
    const success = await AuthViewModel.appleLogin();
    if (success) {
      await this.handlePostAuthSuccess();
      return true;
    }
    return false;
  }

  private static async handlePostAuthSuccess(): Promise<void> {
    const isGuest = useGuestStore.getState().isGuestMode;
    if (isGuest) {
      const user = (await authContainer.authRepository.getCurrentUser()).getValue();
      if (user) {
        await authContainer.migrateGuestDataUseCase.execute(user.id);
      }
      useGuestStore.getState().disableGuestMode();
    }
    authContainer.navigationService.replace('/(tabs)');
  }
}
