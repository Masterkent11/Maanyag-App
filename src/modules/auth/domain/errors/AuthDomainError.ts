export type AuthErrorCode =
  | 'INVALID_EMAIL'
  | 'WEAK_PASSWORD'
  | 'INVALID_CREDENTIALS'
  | 'USER_NOT_FOUND'
  | 'USER_ALREADY_EXISTS'
  | 'SESSION_EXPIRED'
  | 'UNAUTHORIZED'
  | 'OTP_EXPIRED'
  | 'INVALID_OTP'
  | 'NETWORK_ERROR'
  | 'UNKNOWN_ERROR';

export class AuthDomainError extends Error {
  public readonly code: AuthErrorCode;
  public readonly details?: unknown;

  constructor(message: string, code: AuthErrorCode = 'UNKNOWN_ERROR', details?: unknown) {
    super(message);
    this.name = 'AuthDomainError';
    this.code = code;
    this.details = details;

    Object.setPrototypeOf(this, AuthDomainError.prototype);
  }

  public static invalidEmail(msg = 'Invalid email address format'): AuthDomainError {
    return new AuthDomainError(msg, 'INVALID_EMAIL');
  }

  public static weakPassword(msg = 'Password does not meet minimum security criteria'): AuthDomainError {
    return new AuthDomainError(msg, 'WEAK_PASSWORD');
  }

  public static invalidCredentials(msg = 'Invalid email or password'): AuthDomainError {
    return new AuthDomainError(msg, 'INVALID_CREDENTIALS');
  }

  public static sessionExpired(msg = 'Your session has expired. Please sign in again'): AuthDomainError {
    return new AuthDomainError(msg, 'SESSION_EXPIRED');
  }

  public static unauthorized(msg = 'User is not authenticated'): AuthDomainError {
    return new AuthDomainError(msg, 'UNAUTHORIZED');
  }

  public static invalidOtp(msg = 'Verification code is invalid or has expired'): AuthDomainError {
    return new AuthDomainError(msg, 'INVALID_OTP');
  }

  public static networkError(msg = 'Network connection unavailable'): AuthDomainError {
    return new AuthDomainError(msg, 'NETWORK_ERROR');
  }
}
