import { AuthUser } from '../../domain/entities/AuthUser';
import { Session } from '../../domain/entities/Session';

export class AuthDTOMapper {
  public static toUserViewModel(user: AuthUser) {
    return {
      id: user.id,
      email: user.email,
      displayName: user.displayName || user.email.split('@')[0],
      avatarUrl: user.avatarUrl,
      currency: user.currency,
      emailVerified: user.emailVerified,
    };
  }

  public static toSessionViewModel(session: Session) {
    return {
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      expiresAt: session.expiresAt,
      user: this.toUserViewModel(session.user),
    };
  }
}
