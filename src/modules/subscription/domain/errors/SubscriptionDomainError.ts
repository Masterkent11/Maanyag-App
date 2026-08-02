export class SubscriptionDomainError extends Error {
  public readonly code: string;

  constructor(message: string, code = 'SUBSCRIPTION_ERROR') {
    super(message);
    this.name = 'SubscriptionDomainError';
    this.code = code;
  }
}
