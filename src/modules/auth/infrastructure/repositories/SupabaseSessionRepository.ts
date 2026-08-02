import { supabase } from '../../../../infrastructure/supabase/client';
import { Result } from '../../../../shared/utils/Result';
import { Session } from '../../domain/entities/Session';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { ISessionRepository } from '../../domain/interfaces/repositories/ISessionRepository';
import { ISupabaseAuthService } from '../../application/ports/ISupabaseAuthService';
import { ISessionService } from '../../application/ports/ISessionService';
import { SupabaseUserMapper } from '../mappers/SupabaseUserMapper';

export class SupabaseSessionRepository implements ISessionRepository {
  constructor(
    private readonly supabaseAuthService: ISupabaseAuthService,
    private readonly sessionService: ISessionService
  ) {}

  public async restoreSession(): Promise<Result<Session | null, AuthDomainError>> {
    const sessionResult = await this.supabaseAuthService.getCurrentSession();
    if (sessionResult.isSuccess && sessionResult.getValue()) {
      await this.sessionService.setActiveSession(sessionResult.getValue()!);
    }
    return sessionResult;
  }

  public async refreshSession(): Promise<Result<Session | null, AuthDomainError>> {
    const refreshResult = await this.supabaseAuthService.refreshSession();
    if (refreshResult.isSuccess && refreshResult.getValue()) {
      await this.sessionService.setActiveSession(refreshResult.getValue()!);
    }
    return refreshResult;
  }

  public async saveSession(session: Session): Promise<Result<void, AuthDomainError>> {
    return this.sessionService.setActiveSession(session);
  }

  public async clearSession(): Promise<Result<void, AuthDomainError>> {
    return this.sessionService.clearActiveSession();
  }

  public subscribeToAuthChanges(callback: (session: Session | null) => void): () => void {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const domainSession = session ? SupabaseUserMapper.toDomainSession(session) : null;
      if (domainSession) {
        this.sessionService.setActiveSession(domainSession);
      } else {
        this.sessionService.clearActiveSession();
      }
      callback(domainSession);
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }
}
