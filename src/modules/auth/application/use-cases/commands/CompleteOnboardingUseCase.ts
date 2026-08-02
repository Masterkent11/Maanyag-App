import { Result } from '../../../../../shared/utils/Result';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { IOnboardingRepository } from '../../../domain/interfaces/repositories/IOnboardingRepository';

export class CompleteOnboardingUseCase {
  constructor(private readonly onboardingRepository: IOnboardingRepository) {}

  public async execute(): Promise<Result<void, AuthDomainError>> {
    return this.onboardingRepository.setOnboardingCompleted(true);
  }
}
