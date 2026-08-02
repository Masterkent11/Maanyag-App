import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';

export interface AppleAuthResponse {
  identityToken: string;
  nonce?: string;
  fullName?: string;
  email?: string;
}

export interface IAppleAuthService {
  promptAppleSignIn(): Promise<Result<AppleAuthResponse, AuthDomainError>>;
}
