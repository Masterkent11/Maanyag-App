import { Result } from '../../../../../shared/utils/Result';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { IAuthRepository } from '../../../domain/interfaces/repositories/IAuthRepository';
import { ISessionRepository } from '../../../domain/interfaces/repositories/ISessionRepository';

export class DeleteAccountUseCase {
  constructor(
    private readonly authRepository: IAuthRepository,
    private readonly sessionRepository: ISessionRepository
  ) {}

  public async execute(): Promise<Result<void, AuthDomainError>> {
    const deleteResult = await this.authRepository.deleteAccount();
    if (deleteResult.isSuccess) {
      await this.sessionRepository.clearSession();
    }
    return deleteResult;
  }
}
