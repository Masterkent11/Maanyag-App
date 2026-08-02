import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';

export interface ITokenService {
  storeTokens(accessToken: string, refreshToken: string): Promise<Result<void, AuthDomainError>>;
  getAccessToken(): Promise<Result<string | null, AuthDomainError>>;
  getRefreshToken(): Promise<Result<string | null, AuthDomainError>>;
  clearTokens(): Promise<Result<void, AuthDomainError>>;
}
