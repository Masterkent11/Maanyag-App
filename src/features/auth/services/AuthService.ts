import { makeRedirectUri } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { getDatabase } from '../../../infrastructure/sqlite/database';
import { supabase } from '../../../infrastructure/supabase/client';
import { User } from '../domain/User';
import { logger } from '../../../core/logger';

WebBrowser.maybeCompleteAuthSession();

export class AuthService {
  /**
   * Returns current active user from Supabase session or SQLite guest user.
   */
  static async getCurrentUser(): Promise<User> {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        return await this.syncProfileFromSupabase(session.user.id, session.user.email || '');
      }
    } catch (err) {
      logger.warn('Failed restoring Supabase session, falling back to local SQLite user', err);
    }
    return this.getOrCreateAnonymousUser();
  }

  /**
   * Synchronize profile from Supabase profiles table into local SQLite user.
   */
  static async syncProfileFromSupabase(userId: string, email: string): Promise<User> {
    const db = await getDatabase();
    
    // Fetch profile from Supabase
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    const displayName = profile?.display_name || email.split('@')[0] || 'Maanyag User';
    const avatarUrl = profile?.avatar_url || null;
    const currency = profile?.currency || 'PHP';
    const language = profile?.language || 'en';
    const now = new Date().toISOString();

    const user: User = {
      id: userId,
      email,
      displayName,
      avatarUrl,
      currency,
      language,
      isAnonymous: false,
      createdAt: profile?.created_at || now,
      updatedAt: now,
    };

    // Save to local SQLite
    await db.runAsync(
      `INSERT INTO users (id, email, display_name, avatar_url, currency, language, is_anonymous, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         email=excluded.email,
         display_name=excluded.display_name,
         avatar_url=excluded.avatar_url,
         currency=excluded.currency,
         language=excluded.language,
         is_anonymous=0,
         updated_at=excluded.updated_at`,
      [user.id, user.email, user.displayName, user.avatarUrl, user.currency, user.language, now, now]
    );

    return user;
  }

  static async getOrCreateAnonymousUser(): Promise<User> {
    const db = await getDatabase();
    const existing = await db.getFirstAsync<User>('SELECT * FROM users WHERE is_anonymous = 1 LIMIT 1');
    if (existing) {
      return {
        id: existing.id,
        email: existing.email || null,
        displayName: existing.displayName || 'Maanyag Guest',
        avatarUrl: existing.avatarUrl || null,
        currency: existing.currency || 'PHP',
        language: existing.language || 'en',
        isAnonymous: true,
        createdAt: existing.createdAt || new Date().toISOString(),
        updatedAt: existing.updatedAt || new Date().toISOString(),
      };
    }

    const anonymousId = 'anon_' + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
    const now = new Date().toISOString();

    await db.runAsync(
      `INSERT INTO users (id, email, display_name, avatar_url, currency, language, is_anonymous, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)`,
      [anonymousId, null, 'Maanyag Guest', null, 'PHP', 'en', now, now]
    );

    return {
      id: anonymousId,
      email: null,
      displayName: 'Maanyag Guest',
      avatarUrl: null,
      currency: 'PHP',
      language: 'en',
      isAnonymous: true,
      createdAt: now,
      updatedAt: now,
    };
  }

  static async signUpWithEmail(email: string, pass: string, name?: string): Promise<User> {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: pass,
      options: { data: { display_name: name || email.split('@')[0] } },
    });

    if (error) {
      logger.error('Supabase Sign Up Error', error);
      throw error;
    }

    const userId = data.user?.id || 'user_' + Date.now();
    return this.syncProfileFromSupabase(userId, email);
  }

  static async signInWithEmail(email: string, pass: string): Promise<User> {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: pass,
    });

    if (error) {
      logger.error('Supabase Sign In Error', error);
      throw error;
    }

    if (!data.user) {
      throw new Error('User not found');
    }

    return this.syncProfileFromSupabase(data.user.id, data.user.email || email);
  }

  static async resetPassword(email: string): Promise<void> {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: makeRedirectUri({ scheme: 'maanyag' }),
    });

    if (error) {
      logger.error('Supabase Reset Password Error', error);
      throw error;
    }
  }

  static async signInWithGoogle(): Promise<User | null> {
    try {
      const redirectUrl = makeRedirectUri({ scheme: 'maanyag', path: 'auth/callback' });
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          skipBrowserRedirect: true,
        },
      });

      if (error) throw error;
      if (!data.url) throw new Error('Failed to retrieve OAuth URL');

      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);

      if (result.type === 'success' && result.url) {
        const urlParams = new URLSearchParams(result.url.split('#')[1] || result.url.split('?')[1]);
        const accessToken = urlParams.get('access_token');
        const refreshToken = urlParams.get('refresh_token');

        if (accessToken && refreshToken) {
          const { data: sessionData, error: sessionErr } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

          if (sessionErr) throw sessionErr;
          if (sessionData.user) {
            return await this.syncProfileFromSupabase(sessionData.user.id, sessionData.user.email || '');
          }
        }
      }

      return null;
    } catch (err) {
      logger.error('Google Sign In Error', err);
      throw err;
    }
  }

  static async updateProfile(userId: string, updates: Partial<{ displayName: string; avatarUrl: string; currency: string; language: string }>): Promise<User> {
    const payload: any = { updated_at: new Date().toISOString() };
    if (updates.displayName !== undefined) payload.display_name = updates.displayName;
    if (updates.avatarUrl !== undefined) payload.avatar_url = updates.avatarUrl;
    if (updates.currency !== undefined) payload.currency = updates.currency;
    if (updates.language !== undefined) payload.language = updates.language;

    const { error } = await supabase
      .from('profiles')
      .update(payload)
      .eq('id', userId);

    if (error) {
      logger.warn('Failed updating remote profile', error);
    }

    const db = await getDatabase();
    if (updates.displayName !== undefined) {
      await db.runAsync('UPDATE users SET display_name = ? WHERE id = ?', [updates.displayName, userId]);
    }
    if (updates.currency !== undefined) {
      await db.runAsync('UPDATE users SET currency = ? WHERE id = ?', [updates.currency, userId]);
    }
    if (updates.language !== undefined) {
      await db.runAsync('UPDATE users SET language = ? WHERE id = ?', [updates.language, userId]);
    }
    if (updates.avatarUrl !== undefined) {
      await db.runAsync('UPDATE users SET avatar_url = ? WHERE id = ?', [updates.avatarUrl, userId]);
    }

    return this.getCurrentUser();
  }

  static async signOut(): Promise<User> {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      logger.warn('Supabase signout warning', err);
    }
    const db = await getDatabase();
    await db.runAsync('DELETE FROM users');
    return this.getOrCreateAnonymousUser();
  }
}
