import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../errors/AuthDomainError';

export class Email {
  private readonly value: string;

  private constructor(email: string) {
    this.value = email;
    Object.freeze(this);
  }

  public static create(email: string): Result<Email, AuthDomainError> {
    const trimmed = (email || '').trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed || !emailRegex.test(trimmed)) {
      return Result.fail(AuthDomainError.invalidEmail('Please enter a valid email address'));
    }

    return Result.ok(new Email(trimmed));
  }

  public getValue(): string {
    return this.value;
  }
}
