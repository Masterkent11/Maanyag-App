import { Result } from '../../../../../shared/utils/Result';
import { Session } from '../../../domain/entities/Session';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { ISessionRepository } from '../../../domain/interfaces/repositories/ISessionRepository';

export class RefreshTokenUseCase {
  constructor(private readonly sessionRepository: ISessionRepository) {}

  public async execute(): Promise<Result<Session | null, AuthDomainError>> {
    const refreshResult = await this.sessionRepository.refreshSession();
    if (refreshResult.isSuccess && refreshResult.getValue()) {
      await this.sessionRepository.saveSession(refreshResult.getValue()!);
    }
    return refreshResult;
  }
}
