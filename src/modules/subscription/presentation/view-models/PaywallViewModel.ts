import { subscriptionContainer } from '../../composition/SubscriptionContainer';
import { authContainer } from '../../../auth/composition/AuthContainer';
import { useSubscriptionStore } from '../stores/subscriptionStore';

export class PaywallViewModel {
  public static selectPlan(planId: 'lifetime' | 'monthly'): void {
    useSubscriptionStore.getState().setSelectedPlanId(planId);
  }

  public static async startFreeTrial(): Promise<void> {
    const { selectedPlanId, setPurchasing, setPro, setError } = useSubscriptionStore.getState();
    setPurchasing(true);
    setError(null);

    const result = await subscriptionContainer.purchaseSubscriptionUseCase.execute(selectedPlanId);
    setPurchasing(false);

    if (result.isSuccess) {
      setPro(true);
      authContainer.navigationService.replace('/(tabs)');
    } else {
      setError(result.getError().message);
    }
  }

  public static onContinueFree(): void {
    authContainer.navigationService.replace('/(tabs)');
  }

  public static onClose(): void {
    authContainer.navigationService.back();
  }
}
