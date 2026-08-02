import { User as SupabaseUser, Session as SupabaseSession } from '@supabase/supabase-js';
import { AuthUser } from '../../domain/entities/AuthUser';
import { Session } from '../../domain/entities/Session';

export class SupabaseUserMapper {
  public static toDomainUser(user: SupabaseUser): AuthUser {
    const metadata = user.user_metadata || {};
    return new AuthUser({
      id: user.id,
      email: user.email || '',
      displayName: metadata.full_name || metadata.name || metadata.display_name || user.email?.split('@')[0],
      avatarUrl: metadata.avatar_url || metadata.picture,
      emailVerified: !!user.email_confirmed_at,
      currency: metadata.currency || 'PHP',
      createdAt: user.created_at ? new Date(user.created_at) : new Date(),
      updatedAt: user.updated_at ? new Date(user.updated_at) : new Date(),
    });
  }

  public static toDomainSession(session: SupabaseSession): Session {
    return new Session({
      accessToken: session.access_token,
      refreshToken: session.refresh_token,
      expiresAt: session.expires_at || Math.floor(Date.now() / 1000) + 3600,
      user: this.toDomainUser(session.user),
    });
  }
}
