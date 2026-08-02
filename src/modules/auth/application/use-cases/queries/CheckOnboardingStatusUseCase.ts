import { Result } from '../../../../../shared/utils/Result';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { IOnboardingRepository } from '../../../domain/interfaces/repositories/IOnboardingRepository';

export class CheckOnboardingStatusUseCase {
  constructor(private readonly onboardingRepository: IOnboardingRepository) {}

  public async execute(): Promise<Result<boolean, AuthDomainError>> {
    return this.onboardingRepository.isOnboardingCompleted();
  }
}
