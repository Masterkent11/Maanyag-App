import { Result } from '../../../../../shared/utils/Result';
import { AuthDomainError } from '../../errors/AuthDomainError';

export interface IOnboardingRepository {
  isOnboardingCompleted(): Promise<Result<boolean, AuthDomainError>>;
  setOnboardingCompleted(completed: boolean): Promise<Result<void, AuthDomainError>>;
}
