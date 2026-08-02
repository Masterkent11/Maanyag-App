import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';

export interface ISecureStorageService {
  setItem(key: string, value: string): Promise<Result<void, AuthDomainError>>;
  getItem(key: string): Promise<Result<string | null, AuthDomainError>>;
  removeItem(key: string): Promise<Result<void, AuthDomainError>>;
}
