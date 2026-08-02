import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { ITokenService } from '../../application/ports/ITokenService';
import { ISecureStorageService } from '../../application/ports/ISecureStorageService';
import { AUTH_STORAGE_KEYS } from '../../domain/constants/AuthConstants';

export class TokenService implements ITokenService {
  constructor(private readonly secureStorage: ISecureStorageService) {}

  public async storeTokens(accessToken: string, refreshToken: string): Promise<Result<void, AuthDomainError>> {
    await this.secureStorage.setItem(AUTH_STORAGE_KEYS.AUTH_TOKEN, accessToken);
    await this.secureStorage.setItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    return Result.ok(undefined);
  }

  public async getAccessToken(): Promise<Result<string | null, AuthDomainError>> {
    return this.secureStorage.getItem(AUTH_STORAGE_KEYS.AUTH_TOKEN);
  }

  public async getRefreshToken(): Promise<Result<string | null, AuthDomainError>> {
    return this.secureStorage.getItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
  }

  public async clearTokens(): Promise<Result<void, AuthDomainError>> {
    await this.secureStorage.removeItem(AUTH_STORAGE_KEYS.AUTH_TOKEN);
    await this.secureStorage.removeItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
    return Result.ok(undefined);
  }
}
