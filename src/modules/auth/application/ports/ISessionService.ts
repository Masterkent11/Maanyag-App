import { Result } from '../../../../shared/utils/Result';
import { Session } from '../../domain/entities/Session';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';

export interface ISessionService {
  getActiveSession(): Promise<Result<Session | null, AuthDomainError>>;
  setActiveSession(session: Session): Promise<Result<void, AuthDomainError>>;
  clearActiveSession(): Promise<Result<void, AuthDomainError>>;
}
