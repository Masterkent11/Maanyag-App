export interface IAnalyticsService {
  trackEvent(eventName: string, properties?: Record<string, unknown>): void;
  setUserContext(userId: string, properties?: Record<string, unknown>): void;
}
