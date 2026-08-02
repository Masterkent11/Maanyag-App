import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { supabase } from '../../../../infrastructure/supabase/client';
import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { IGoogleAuthService } from '../../application/ports/IGoogleAuthService';
import { GoogleAuthResponse } from '../../application/dto/GoogleAuthResponse';

WebBrowser.maybeCompleteAuthSession();

export class GoogleAuthService implements IGoogleAuthService {
  public async promptGoogleSignIn(): Promise<Result<GoogleAuthResponse, AuthDomainError>> {
    try {
      const redirectUrl = Linking.createURL('/auth/callback');

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          skipBrowserRedirect: true,
        },
      });

      if (error || !data.url) {
        return Result.fail(new AuthDomainError(error?.message || 'Google OAuth failed to start', 'UNKNOWN_ERROR', error));
      }

      const res = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);

      if (res.type === 'success' && res.url) {
        const urlParams = new URLSearchParams(res.url.split('#')[1] || res.url.split('?')[1]);
        const idToken = urlParams.get('id_token') || undefined;
        const accessToken = urlParams.get('access_token') || undefined;

        return Result.ok({
          idToken,
          accessToken,
        });
      }

      if (res.type === 'cancel' || res.type === 'dismiss') {
        return Result.fail(new AuthDomainError('Google Sign In was cancelled', 'UNKNOWN_ERROR'));
      }

      return Result.fail(new AuthDomainError('Google authentication incomplete', 'UNKNOWN_ERROR'));
    } catch (err) {
      return Result.fail(new AuthDomainError('Google authentication failed', 'UNKNOWN_ERROR', err));
    }
  }
}
