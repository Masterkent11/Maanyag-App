import { Result } from '../../../../shared/utils/Result';
import { SubscriptionPlan } from '../../domain/entities/SubscriptionPlan';
import { SubscriptionDomainError } from '../../domain/errors/SubscriptionDomainError';
import { ISubscriptionRepository } from '../../domain/interfaces/repositories/ISubscriptionRepository';
import { IPaywallService } from '../../application/ports/IPaywallService';

export class RevenueCatSubscriptionRepository implements ISubscriptionRepository {
  constructor(private readonly paywallService: IPaywallService) {}

  public async getPlans(): Promise<Result<SubscriptionPlan[], SubscriptionDomainError>> {
    return this.paywallService.fetchPlans();
  }

  public async purchasePlan(planId: string): Promise<Result<boolean, SubscriptionDomainError>> {
    return this.paywallService.executePurchase(planId);
  }

  public async restorePurchases(): Promise<Result<boolean, SubscriptionDomainError>> {
    return this.paywallService.restore();
  }
}
