import { Result } from '../../../../shared/utils/Result';
import { SubscriptionPlan } from '../../domain/entities/SubscriptionPlan';
import { SubscriptionDomainError } from '../../domain/errors/SubscriptionDomainError';
import { IPaywallService } from '../../application/ports/IPaywallService';

export class PaywallService implements IPaywallService {
  public async fetchPlans(): Promise<Result<SubscriptionPlan[], SubscriptionDomainError>> {
    const plans = [
      new SubscriptionPlan({
        id: 'lifetime',
        name: 'Lifetime Access',
        price: '₱1,299',
        badge: 'Save over 85%',
        savingsPercentage: 85,
        isPopular: true,
      }),
      new SubscriptionPlan({
        id: 'monthly',
        name: 'Monthly Plan',
        price: '₱149/month',
      }),
    ];
    return Result.ok(plans);
  }

  public async executePurchase(planId: string): Promise<Result<boolean, SubscriptionDomainError>> {
    return Result.ok(true);
  }

  public async restore(): Promise<Result<boolean, SubscriptionDomainError>> {
    return Result.ok(true);
  }
}
