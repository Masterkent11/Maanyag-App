import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { Session } from '../../domain/entities/Session';
import { AuthUser } from '../../domain/entities/AuthUser';

export interface ISupabaseAuthService {
  signInWithPassword(email: string, pass: string): Promise<Result<Session, AuthDomainError>>;
  signUpWithPassword(email: string, pass: string, name?: string): Promise<Result<Session | { user: AuthUser; requiresVerification: boolean }, AuthDomainError>>;
  signInWithIdToken(provider: 'google' | 'apple', idToken: string, accessToken?: string): Promise<Result<Session, AuthDomainError>>;
  resetPasswordForEmail(email: string): Promise<Result<boolean, AuthDomainError>>;
  verifyOtp(email: string, token: string, type: 'signup' | 'recovery' | 'magiclink'): Promise<Result<Session, AuthDomainError>>;
  resendOtp(email: string, type: 'signup' | 'recovery'): Promise<Result<boolean, AuthDomainError>>;
  signOut(): Promise<Result<void, AuthDomainError>>;
  getCurrentSession(): Promise<Result<Session | null, AuthDomainError>>;
  refreshSession(): Promise<Result<Session | null, AuthDomainError>>;
}
