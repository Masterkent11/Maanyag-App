import { AuthUser } from './AuthUser';

export interface SessionProps {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  user: AuthUser;
}

export class Session {
  private readonly props: SessionProps;

  constructor(props: SessionProps) {
    this.props = Object.freeze({ ...props });
  }

  public get accessToken(): string {
    return this.props.accessToken;
  }

  public get refreshToken(): string {
    return this.props.refreshToken;
  }

  public get expiresAt(): number {
    return this.props.expiresAt;
  }

  public get user(): AuthUser {
    return this.props.user;
  }

  public isExpired(): boolean {
    const nowInSeconds = Math.floor(Date.now() / 1000);
    return this.props.expiresAt <= nowInSeconds;
  }
}
