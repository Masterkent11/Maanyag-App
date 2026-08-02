import { Result } from '../../../../../shared/utils/Result';
import { AuthUser } from '../../entities/AuthUser';
import { Session } from '../../entities/Session';
import { AuthDomainError } from '../../errors/AuthDomainError';

export interface IAuthRepository {
  signInWithEmail(email: string, password: string): Promise<Result<Session, AuthDomainError>>;
  signUpWithEmail(email: string, password: string, name?: string): Promise<Result<Session | { user: AuthUser; requiresVerification: boolean }, AuthDomainError>>;
  signInWithGoogle(idToken?: string, accessToken?: string): Promise<Result<Session, AuthDomainError>>;
  signInWithApple(idToken: string, nonce?: string): Promise<Result<Session, AuthDomainError>>;
  forgotPassword(email: string): Promise<Result<boolean, AuthDomainError>>;
  verifyOtp(email: string, token: string, type: 'signup' | 'recovery' | 'magiclink'): Promise<Result<Session, AuthDomainError>>;
  resendOtp(email: string, type: 'signup' | 'recovery'): Promise<Result<boolean, AuthDomainError>>;
  signOut(): Promise<Result<void, AuthDomainError>>;
  getCurrentUser(): Promise<Result<AuthUser | null, AuthDomainError>>;
  deleteAccount(): Promise<Result<void, AuthDomainError>>;
}
