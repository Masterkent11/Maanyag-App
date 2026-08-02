import { Result } from '../../../../../shared/utils/Result';
import { SubscriptionPlan } from '../../entities/SubscriptionPlan';
import { SubscriptionDomainError } from '../../errors/SubscriptionDomainError';

export interface ISubscriptionRepository {
  getPlans(): Promise<Result<SubscriptionPlan[], SubscriptionDomainError>>;
  purchasePlan(planId: string): Promise<Result<boolean, SubscriptionDomainError>>;
  restorePurchases(): Promise<Result<boolean, SubscriptionDomainError>>;
}
