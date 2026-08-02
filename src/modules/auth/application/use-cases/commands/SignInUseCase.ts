import { Result } from '../../../../../shared/utils/Result';
import { Session } from '../../../domain/entities/Session';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';
import { IAuthRepository } from '../../../domain/interfaces/repositories/IAuthRepository';
import { ISessionRepository } from '../../../domain/interfaces/repositories/ISessionRepository';
import { Email } from '../../../domain/value-objects/Email';
import { Password } from '../../../domain/value-objects/Password';

export class SignInUseCase {
  constructor(
    private readonly authRepository: IAuthRepository,
    private readonly sessionRepository: ISessionRepository
  ) {}

  public async execute(emailStr: string, passStr: string): Promise<Result<Session, AuthDomainError>> {
    const emailResult = Email.create(emailStr);
    if (emailResult.isFailure) return Result.fail(emailResult.getError());

    const passResult = Password.create(passStr);
    if (passResult.isFailure) return Result.fail(passResult.getError());

    const authResult = await this.authRepository.signInWithEmail(
      emailResult.getValue().getValue(),
      passResult.getValue().getValue()
    );

    if (authResult.isSuccess) {
      await this.sessionRepository.saveSession(authResult.getValue());
    }

    return authResult;
  }
}
