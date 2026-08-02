export interface AuthUserProps {
  id: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
  emailVerified: boolean;
  currency?: string;
  createdAt: Date;
  updatedAt: Date;
}

export class AuthUser {
  private readonly props: AuthUserProps;

  constructor(props: AuthUserProps) {
    this.props = Object.freeze({ ...props });
  }

  public get id(): string {
    return this.props.id;
  }

  public get email(): string {
    return this.props.email;
  }

  public get displayName(): string | undefined {
    return this.props.displayName;
  }

  public get avatarUrl(): string | undefined {
    return this.props.avatarUrl;
  }

  public get emailVerified(): boolean {
    return this.props.emailVerified;
  }

  public get currency(): string {
    return this.props.currency || 'PHP';
  }

  public get createdAt(): Date {
    return this.props.createdAt;
  }

  public get updatedAt(): Date {
    return this.props.updatedAt;
  }

  public toJSON(): AuthUserProps {
    return { ...this.props };
  }
}
