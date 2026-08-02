import * as Linking from 'expo-linking';
import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { IDeepLinkService } from '../../application/ports/IDeepLinkService';

export class DeepLinkService implements IDeepLinkService {
  public async getInitialUrl(): Promise<Result<string | null, AuthDomainError>> {
    try {
      const url = await Linking.getInitialURL();
      return Result.ok(url);
    } catch (err) {
      return Result.fail(new AuthDomainError('Failed to fetch initial deep link', 'UNKNOWN_ERROR', err));
    }
  }

  public subscribeToDeepLinks(callback: (url: string) => void): () => void {
    const subscription = Linking.addEventListener('url', (event) => {
      if (event.url) {
        callback(event.url);
      }
    });

    return () => {
      subscription.remove();
    };
  }
}
