import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../errors/AuthDomainError';
import { AUTH_CONFIG } from '../constants/AuthConstants';

export type PasswordStrength = 'WEAK' | 'FAIR' | 'GOOD' | 'STRONG';

export class Password {
  private readonly value: string;

  private constructor(password: string) {
    this.value = password;
    Object.freeze(this);
  }

  public static create(password: string): Result<Password, AuthDomainError> {
    if (!password || password.length < AUTH_CONFIG.MIN_PASSWORD_LENGTH) {
      return Result.fail(
        AuthDomainError.weakPassword(`Password must be at least ${AUTH_CONFIG.MIN_PASSWORD_LENGTH} characters`)
      );
    }
    return Result.ok(new Password(password));
  }

  public getValue(): string {
    return this.value;
  }

  public calculateStrength(): PasswordStrength {
    let score = 0;
    if (this.value.length >= 8) score++;
    if (this.value.length >= 12) score++;
    if (/[A-Z]/.test(this.value)) score++;
    if (/[0-9]/.test(this.value)) score++;
    if (/[^A-Za-z0-9]/.test(this.value)) score++;

    if (score <= 2) return 'WEAK';
    if (score === 3) return 'FAIR';
    if (score === 4) return 'GOOD';
    return 'STRONG';
  }
}
