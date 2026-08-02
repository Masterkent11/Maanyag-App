import { authContainer } from '../../composition/AuthContainer';
import { useGuestStore } from '../stores/guestStore';
import { useNavigationStore } from '../stores/navigationStore';
import { AuthViewModel } from './AuthViewModel';

export class SignUpViewModel {
  public static async submitSignUp(
    fullName: string,
    email: string,
    pass: string
  ): Promise<{ success: boolean; requiresVerification: boolean }> {
    authContainer.analyticsService.trackEvent('submit_sign_up');
    const res = await AuthViewModel.signUp(fullName, email, pass);

    if (res.success) {
      if (res.requiresVerification) {
        useNavigationStore.getState().setPendingVerification(email, 'signup');
        authContainer.navigationService.navigate('/auth/verification');
      } else {
        await this.handlePostAuthSuccess();
      }
    }

    return res;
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
