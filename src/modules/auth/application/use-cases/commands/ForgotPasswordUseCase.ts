import { Result } from '../../../../../shared/utils/Result';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { IAuthRepository } from '../../../domain/interfaces/repositories/IAuthRepository';
import { Email } from '../../../domain/value-objects/Email';

export class ForgotPasswordUseCase {
  constructor(private readonly authRepository: IAuthRepository) {}

  public async execute(emailStr: string): Promise<Result<boolean, AuthDomainError>> {
    const emailResult = Email.create(emailStr);
    if (emailResult.isFailure) return Result.fail(emailResult.getError());

    return this.authRepository.forgotPassword(emailResult.getValue().getValue());
  }
}
