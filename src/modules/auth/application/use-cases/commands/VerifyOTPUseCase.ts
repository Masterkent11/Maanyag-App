import { Result } from '../../../../../shared/utils/Result';
import { Session } from '../../../domain/entities/Session';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { IAuthRepository } from '../../../domain/interfaces/repositories/IAuthRepository';
import { ISessionRepository } from '../../../domain/interfaces/repositories/ISessionRepository';
import { Email } from '../../../domain/value-objects/Email';

export class VerifyOTPUseCase {
  constructor(
    private readonly authRepository: IAuthRepository,
    private readonly sessionRepository: ISessionRepository
  ) {}

  public async execute(
    emailStr: string,
    code: string,
    type: 'signup' | 'recovery' | 'magiclink'
  ): Promise<Result<Session, AuthDomainError>> {
    const emailResult = Email.create(emailStr);
    if (emailResult.isFailure) return Result.fail(emailResult.getError());

    if (!code || code.trim().length !== 6) {
      return Result.fail(AuthDomainError.invalidOtp('Verification code must be 6 digits'));
    }

    const verifyResult = await this.authRepository.verifyOtp(
      emailResult.getValue().getValue(),
      code.trim(),
      type
    );

    if (verifyResult.isSuccess) {
      await this.sessionRepository.saveSession(verifyResult.getValue());
    }

    return verifyResult;
  }
}
