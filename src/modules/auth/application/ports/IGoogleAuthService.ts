import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { GoogleAuthResponse } from '../dto/GoogleAuthResponse';

export interface IGoogleAuthService {
  promptGoogleSignIn(): Promise<Result<GoogleAuthResponse, AuthDomainError>>;
}
