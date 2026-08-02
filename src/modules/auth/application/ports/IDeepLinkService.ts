import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';

export interface IDeepLinkService {
  getInitialUrl(): Promise<Result<string | null, AuthDomainError>>;
  subscribeToDeepLinks(callback: (url: string) => void): () => void;
}
