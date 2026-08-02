import { authContainer } from '../../composition/AuthContainer';
import { useOnboardingStore } from '../stores/onboardingStore';

export class OnboardingViewModel {
  public static async completeOnboarding(): Promise<void> {
    await authContainer.completeOnboardingUseCase.execute();
    useOnboardingStore.getState().setCompleted(true);
  }
}
