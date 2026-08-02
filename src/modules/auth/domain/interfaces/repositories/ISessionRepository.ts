import { Result } from '../../../../../shared/utils/Result';
import { Session } from '../../entities/Session';
import { AuthDomainError } from '../../errors/AuthDomainError';

export interface ISessionRepository {
  restoreSession(): Promise<Result<Session | null, AuthDomainError>>;
  refreshSession(): Promise<Result<Session | null, AuthDomainError>>;
  saveSession(session: Session): Promise<Result<void, AuthDomainError>>;
  clearSession(): Promise<Result<void, AuthDomainError>>;
  subscribeToAuthChanges(callback: (session: Session | null) => void): () => void;
}
