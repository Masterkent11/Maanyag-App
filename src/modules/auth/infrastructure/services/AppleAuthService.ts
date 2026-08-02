import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { IAppleAuthService, AppleAuthResponse } from '../../application/ports/IAppleAuthService';

export class AppleAuthService implements IAppleAuthService {
  public async promptAppleSignIn(): Promise<Result<AppleAuthResponse, AuthDomainError>> {
    // Standard future-ready stub for Apple SSO
    return Result.fail(new AuthDomainError('Apple Sign In requires an active iOS App Bundle ID configuration', 'UNKNOWN_ERROR'));
  }
}
