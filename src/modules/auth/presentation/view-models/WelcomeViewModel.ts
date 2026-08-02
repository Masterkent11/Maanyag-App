import { authContainer } from '../../composition/AuthContainer';
import { useGuestStore } from '../stores/guestStore';
import { AuthViewModel } from './AuthViewModel';

export class WelcomeViewModel {
  public static onContinueWithGoogle = async (): Promise<void> => {
    authContainer.analyticsService.trackEvent('welcome_continue_google');
    const success = await AuthViewModel.googleLogin();
    if (success) {
      authContainer.navigationService.replace('/(tabs)');
    }
  };

  public static onContinueWithApple = async (): Promise<void> => {
    authContainer.analyticsService.trackEvent('welcome_continue_apple');
    const success = await AuthViewModel.appleLogin();
    if (success) {
      authContainer.navigationService.replace('/(tabs)');
    }
  };

  public static onContinueWithEmail = (): void => {
    authContainer.analyticsService.trackEvent('welcome_continue_email');
    authContainer.navigationService.navigate('/auth/sign-in');
  };

  public static onCreateAccount = (): void => {
    authContainer.analyticsService.trackEvent('welcome_create_account');
    authContainer.navigationService.navigate('/auth/sign-up');
  };

  public static onTryDemo = (): void => {
    authContainer.analyticsService.trackEvent('welcome_try_demo');
    useGuestStore.getState().enableGuestMode();
    authContainer.navigationService.replace('/(tabs)');
  };
}
