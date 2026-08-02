import { Result } from '../../../../shared/utils/Result';
import { Session } from '../../domain/entities/Session';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { ISessionService } from '../../application/ports/ISessionService';
import { ISecureStorageService } from '../../application/ports/ISecureStorageService';
import { AUTH_STORAGE_KEYS } from '../../domain/constants/AuthConstants';

export class SessionService implements ISessionService {
  private memorySession: Session | null = null;

  constructor(private readonly secureStorage: ISecureStorageService) {}

  public async getActiveSession(): Promise<Result<Session | null, AuthDomainError>> {
    return Result.ok(this.memorySession);
  }

  public async setActiveSession(session: Session): Promise<Result<void, AuthDomainError>> {
    this.memorySession = session;
    await this.secureStorage.setItem(AUTH_STORAGE_KEYS.AUTH_TOKEN, session.accessToken);
    await this.secureStorage.setItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN, session.refreshToken);
    return Result.ok(undefined);
  }

  public async clearActiveSession(): Promise<Result<void, AuthDomainError>> {
    this.memorySession = null;
    await this.secureStorage.removeItem(AUTH_STORAGE_KEYS.AUTH_TOKEN);
    await this.secureStorage.removeItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
    await this.secureStorage.removeItem(AUTH_STORAGE_KEYS.USER_DATA);
    return Result.ok(undefined);
  }
}
