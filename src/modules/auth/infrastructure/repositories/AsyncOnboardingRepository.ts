import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { IOnboardingRepository } from '../../domain/interfaces/repositories/IOnboardingRepository';
import { ISecureStorageService } from '../../application/ports/ISecureStorageService';
import { AUTH_STORAGE_KEYS } from '../../domain/constants/AuthConstants';

export class AsyncOnboardingRepository implements IOnboardingRepository {
  constructor(private readonly secureStorage: ISecureStorageService) {}

  public async isOnboardingCompleted(): Promise<Result<boolean, AuthDomainError>> {
    const valResult = await this.secureStorage.getItem(AUTH_STORAGE_KEYS.ONBOARDING_COMPLETED);
    if (valResult.isFailure) return Result.ok(false);
    return Result.ok(valResult.getValue() === 'true');
  }

  public async setOnboardingCompleted(completed: boolean): Promise<Result<void, AuthDomainError>> {
    return this.secureStorage.setItem(AUTH_STORAGE_KEYS.ONBOARDING_COMPLETED, completed ? 'true' : 'false');
  }
}
