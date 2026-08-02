import { Result } from '../../../../../shared/utils/Result';
import { Session } from '../../../domain/entities/Session';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { ISessionRepository } from '../../../domain/interfaces/repositories/ISessionRepository';

export class RestoreSessionUseCase {
  constructor(private readonly sessionRepository: ISessionRepository) {}

  public async execute(): Promise<Result<Session | null, AuthDomainError>> {
    const sessionResult = await this.sessionRepository.restoreSession();
    if (sessionResult.isSuccess && sessionResult.getValue()?.isExpired()) {
      return this.sessionRepository.refreshSession();
    }
    return sessionResult;
  }
}
