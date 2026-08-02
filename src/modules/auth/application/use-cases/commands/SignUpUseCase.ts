import { Result } from '../../../../../shared/utils/Result';
import { AuthUser } from '../../../domain/entities/AuthUser';
import { Session } from '../../../domain/entities/Session';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { IAuthRepository } from '../../../domain/interfaces/repositories/IAuthRepository';
import { ISessionRepository } from '../../../domain/interfaces/repositories/ISessionRepository';
import { Email } from '../../../domain/value-objects/Email';
import { Password } from '../../../domain/value-objects/Password';

export type SignUpResultType = Session | { user: AuthUser; requiresVerification: boolean };

export class SignUpUseCase {
  constructor(
    private readonly authRepository: IAuthRepository,
    private readonly sessionRepository: ISessionRepository
  ) {}

  public async execute(
    fullName: string,
    emailStr: string,
    passStr: string
  ): Promise<Result<SignUpResultType, AuthDomainError>> {
    const emailResult = Email.create(emailStr);
    if (emailResult.isFailure) return Result.fail(emailResult.getError());

    const passResult = Password.create(passStr);
    if (passResult.isFailure) return Result.fail(passResult.getError());

    const signUpResult = await this.authRepository.signUpWithEmail(
      emailResult.getValue().getValue(),
      passResult.getValue().getValue(),
      fullName.trim()
    );

    if (signUpResult.isSuccess) {
      const value = signUpResult.getValue();
      if ('accessToken' in value) {
        await this.sessionRepository.saveSession(value);
      }
    }

    return signUpResult;
  }
}
