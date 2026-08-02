import { Result } from '../../../../../shared/utils/Result';
import { Session } from '../../../domain/entities/Session';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { IAuthRepository } from '../../../domain/interfaces/repositories/IAuthRepository';
import { ISessionRepository } from '../../../domain/interfaces/repositories/ISessionRepository';
import { IGoogleAuthService } from '../../ports/IGoogleAuthService';

export class GoogleLoginUseCase {
  constructor(
    private readonly googleAuthService: IGoogleAuthService,
    private readonly authRepository: IAuthRepository,
    private readonly sessionRepository: ISessionRepository
  ) {}

  public async execute(): Promise<Result<Session, AuthDomainError>> {
    const googleResult = await this.googleAuthService.promptGoogleSignIn();
    if (googleResult.isFailure) return Result.fail(googleResult.getError());

    const { idToken, accessToken } = googleResult.getValue();
    const authResult = await this.authRepository.signInWithGoogle(idToken, accessToken);

    if (authResult.isSuccess) {
      await this.sessionRepository.saveSession(authResult.getValue());
    }

    return authResult;
  }
}
