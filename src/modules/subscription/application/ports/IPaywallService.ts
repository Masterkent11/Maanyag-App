import { Result } from '../../../../shared/utils/Result';
import { SubscriptionPlan } from '../../domain/entities/SubscriptionPlan';
import { SubscriptionDomainError } from '../../domain/errors/SubscriptionDomainError';

export interface IPaywallService {
  fetchPlans(): Promise<Result<SubscriptionPlan[], SubscriptionDomainError>>;
  executePurchase(planId: string): Promise<Result<boolean, SubscriptionDomainError>>;
  restore(): Promise<Result<boolean, SubscriptionDomainError>>;
}
