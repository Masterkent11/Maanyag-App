import { Result } from '../../../../../shared/utils/Result';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { IAuthRepository } from '../../../domain/interfaces/repositories/IAuthRepository';
import { ISessionRepository } from '../../../domain/interfaces/repositories/ISessionRepository';

export class LogoutUseCase {
  constructor(
    private readonly authRepository: IAuthRepository,
    private readonly sessionRepository: ISessionRepository
  ) {}

  public async execute(): Promise<Result<void, AuthDomainError>> {
    await this.sessionRepository.clearSession();
    return this.authRepository.signOut();
  }
}
