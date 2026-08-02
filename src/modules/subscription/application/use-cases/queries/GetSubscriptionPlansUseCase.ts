import { Result } from '../../../../../shared/utils/Result';
import { SubscriptionPlan } from '../../../domain/entities/SubscriptionPlan';
import { SubscriptionDomainError } from '../../../domain/errors/SubscriptionDomainError';
import { ISubscriptionRepository } from '../../../domain/interfaces/repositories/ISubscriptionRepository';

export class GetSubscriptionPlansUseCase {
  constructor(private readonly subscriptionRepository: ISubscriptionRepository) {}

  public async execute(): Promise<Result<SubscriptionPlan[], SubscriptionDomainError>> {
    return this.subscriptionRepository.getPlans();
  }
}
