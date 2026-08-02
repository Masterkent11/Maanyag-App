import { supabase } from '../../../../infrastructure/supabase/client';
import { Result } from '../../../../shared/utils/Result';
import { AuthUser } from '../../domain/entities/AuthUser';
import { Session } from '../../domain/entities/Session';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { ISupabaseAuthService } from '../../application/ports/ISupabaseAuthService';
import { SupabaseUserMapper } from '../mappers/SupabaseUserMapper';

export class SupabaseAuthService implements ISupabaseAuthService {
  public async signInWithPassword(email: string, pass: string): Promise<Result<Session, AuthDomainError>> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: pass,
      });

      if (error) {
        return Result.fail(new AuthDomainError(error.message, 'INVALID_CREDENTIALS', error));
      }

      if (!data.session) {
        return Result.fail(AuthDomainError.unauthorized('No session returned from authentication server'));
      }

      return Result.ok(SupabaseUserMapper.toDomainSession(data.session));
    } catch (err) {
      return Result.fail(new AuthDomainError('Failed to sign in', 'UNKNOWN_ERROR', err));
    }
  }

  public async signUpWithPassword(
    email: string,
    pass: string,
    name?: string
  ): Promise<Result<Session | { user: AuthUser; requiresVerification: boolean }, AuthDomainError>> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: pass,
        options: {
          data: {
            full_name: name,
            display_name: name,
          },
        },
      });

      if (error) {
        return Result.fail(new AuthDomainError(error.message, 'USER_ALREADY_EXISTS', error));
      }

      if (data.session) {
        return Result.ok(SupabaseUserMapper.toDomainSession(data.session));
      }

      if (data.user) {
        return Result.ok({
          user: SupabaseUserMapper.toDomainUser(data.user),
          requiresVerification: true,
        });
      }

      return Result.fail(new AuthDomainError('Sign up failed with empty server response'));
    } catch (err) {
      return Result.fail(new AuthDomainError('Registration encountered an error', 'UNKNOWN_ERROR', err));
    }
  }

  public async signInWithIdToken(
    provider: 'google' | 'apple',
    idToken: string,
    accessToken?: string
  ): Promise<Result<Session, AuthDomainError>> {
    try {
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider,
        token: idToken,
        access_token: accessToken,
      });

      if (error) {
        return Result.fail(new AuthDomainError(error.message, 'INVALID_CREDENTIALS', error));
      }

      if (!data.session) {
        return Result.fail(AuthDomainError.unauthorized('No session returned from OAuth provider'));
      }

      return Result.ok(SupabaseUserMapper.toDomainSession(data.session));
    } catch (err) {
      return Result.fail(new AuthDomainError('OAuth authentication failed', 'UNKNOWN_ERROR', err));
    }
  }

  public async resetPasswordForEmail(email: string): Promise<Result<boolean, AuthDomainError>> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) {
        return Result.fail(new AuthDomainError(error.message, 'UNKNOWN_ERROR', error));
      }
      return Result.ok(true);
    } catch (err) {
      return Result.fail(new AuthDomainError('Password reset request failed', 'UNKNOWN_ERROR', err));
    }
  }

  public async verifyOtp(
    email: string,
    token: string,
    type: 'signup' | 'recovery' | 'magiclink'
  ): Promise<Result<Session, AuthDomainError>> {
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token,
        type,
      });

      if (error) {
        return Result.fail(AuthDomainError.invalidOtp(error.message));
      }

      if (!data.session) {
        return Result.fail(AuthDomainError.invalidOtp('Invalid or expired OTP code'));
      }

      return Result.ok(SupabaseUserMapper.toDomainSession(data.session));
    } catch (err) {
      return Result.fail(new AuthDomainError('Verification failed', 'UNKNOWN_ERROR', err));
    }
  }

  public async resendOtp(email: string, type: 'signup' | 'recovery'): Promise<Result<boolean, AuthDomainError>> {
    try {
      const { error } = await supabase.auth.resend({
        email,
        type: type === 'signup' ? 'signup' : ('email_change' as any),
      });

      if (error) {
        return Result.fail(new AuthDomainError(error.message, 'UNKNOWN_ERROR', error));
      }

      return Result.ok(true);
    } catch (err) {
      return Result.fail(new AuthDomainError('Resend OTP failed', 'UNKNOWN_ERROR', err));
    }
  }

  public async signOut(): Promise<Result<void, AuthDomainError>> {
    try {
      await supabase.auth.signOut();
      return Result.ok(undefined);
    } catch (err) {
      return Result.fail(new AuthDomainError('Sign out error', 'UNKNOWN_ERROR', err));
    }
  }

  public async getCurrentSession(): Promise<Result<Session | null, AuthDomainError>> {
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        return Result.fail(new AuthDomainError(error.message, 'SESSION_EXPIRED', error));
      }
      if (!data.session) {
        return Result.ok(null);
      }
      return Result.ok(SupabaseUserMapper.toDomainSession(data.session));
    } catch (err) {
      return Result.fail(new AuthDomainError('Failed to fetch session', 'UNKNOWN_ERROR', err));
    }
  }

  public async refreshSession(): Promise<Result<Session | null, AuthDomainError>> {
    try {
      const { data, error } = await supabase.auth.refreshSession();
      if (error) {
        return Result.fail(new AuthDomainError(error.message, 'SESSION_EXPIRED', error));
      }
      if (!data.session) {
        return Result.ok(null);
      }
      return Result.ok(SupabaseUserMapper.toDomainSession(data.session));
    } catch (err) {
      return Result.fail(new AuthDomainError('Session refresh failed', 'UNKNOWN_ERROR', err));
    }
  }
}
