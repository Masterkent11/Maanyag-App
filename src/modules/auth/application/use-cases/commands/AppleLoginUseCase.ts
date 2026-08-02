import { Result } from '../../../../../shared/utils/Result';
import { Session } from '../../../domain/entities/Session';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { IAuthRepository } from '../../../domain/interfaces/repositories/IAuthRepository';
import { ISessionRepository } from '../../../domain/interfaces/repositories/ISessionRepository';
import { IAppleAuthService } from '../../ports/IAppleAuthService';

export class AppleLoginUseCase {
  constructor(
    private readonly appleAuthService: IAppleAuthService,
    private readonly authRepository: IAuthRepository,
    private readonly sessionRepository: ISessionRepository
  ) {}

  public async execute(): Promise<Result<Session, AuthDomainError>> {
    const appleResult = await this.appleAuthService.promptAppleSignIn();
    if (appleResult.isFailure) return Result.fail(appleResult.getError());

    const { identityToken, nonce } = appleResult.getValue();
    const authResult = await this.authRepository.signInWithApple(identityToken, nonce);

    if (authResult.isSuccess) {
      await this.sessionRepository.saveSession(authResult.getValue());
    }

    return authResult;
  }
}
