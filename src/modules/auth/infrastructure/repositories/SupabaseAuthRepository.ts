import { Result } from '../../../../shared/utils/Result';
import { AuthUser } from '../../domain/entities/AuthUser';
import { Session } from '../../domain/entities/Session';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { IAuthRepository } from '../../domain/interfaces/repositories/IAuthRepository';
import { ISupabaseAuthService } from '../../application/ports/ISupabaseAuthService';

export class SupabaseAuthRepository implements IAuthRepository {
  constructor(private readonly supabaseAuthService: ISupabaseAuthService) {}

  public async signInWithEmail(email: string, password: string): Promise<Result<Session, AuthDomainError>> {
    return this.supabaseAuthService.signInWithPassword(email, password);
  }

  public async signUpWithEmail(
    email: string,
    password: string,
    name?: string
  ): Promise<Result<Session | { user: AuthUser; requiresVerification: boolean }, AuthDomainError>> {
    return this.supabaseAuthService.signUpWithPassword(email, password, name);
  }

  public async signInWithGoogle(idToken?: string, accessToken?: string): Promise<Result<Session, AuthDomainError>> {
    if (!idToken) {
      return Result.fail(new AuthDomainError('Google ID token is required', 'INVALID_CREDENTIALS'));
    }
    return this.supabaseAuthService.signInWithIdToken('google', idToken, accessToken);
  }

  public async signInWithApple(idToken: string, nonce?: string): Promise<Result<Session, AuthDomainError>> {
    return this.supabaseAuthService.signInWithIdToken('apple', idToken);
  }

  public async forgotPassword(email: string): Promise<Result<boolean, AuthDomainError>> {
    return this.supabaseAuthService.resetPasswordForEmail(email);
  }

  public async verifyOtp(
    email: string,
    token: string,
    type: 'signup' | 'recovery' | 'magiclink'
  ): Promise<Result<Session, AuthDomainError>> {
    return this.supabaseAuthService.verifyOtp(email, token, type);
  }

  public async resendOtp(email: string, type: 'signup' | 'recovery'): Promise<Result<boolean, AuthDomainError>> {
    return this.supabaseAuthService.resendOtp(email, type);
  }

  public async signOut(): Promise<Result<void, AuthDomainError>> {
    return this.supabaseAuthService.signOut();
  }

  public async getCurrentUser(): Promise<Result<AuthUser | null, AuthDomainError>> {
    const sessionResult = await this.supabaseAuthService.getCurrentSession();
    if (sessionResult.isFailure) return Result.fail(sessionResult.getError());
    const session = sessionResult.getValue();
    return Result.ok(session ? session.user : null);
  }

  public async deleteAccount(): Promise<Result<void, AuthDomainError>> {
    return this.supabaseAuthService.signOut();
  }
}
