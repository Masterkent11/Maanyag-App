import { Result } from '../../../../../shared/utils/Result';
import { SubscriptionDomainError } from '../../../domain/errors/SubscriptionDomainError';
import { ISubscriptionRepository } from '../../../domain/interfaces/repositories/ISubscriptionRepository';

export class PurchaseSubscriptionUseCase {
  constructor(private readonly subscriptionRepository: ISubscriptionRepository) {}

  public async execute(planId: string): Promise<Result<boolean, SubscriptionDomainError>> {
    return this.subscriptionRepository.purchasePlan(planId);
  }
}
