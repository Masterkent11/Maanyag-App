import { logger } from '../../../../core/logger';
import { IAnalyticsService } from '../../application/ports/IAnalyticsService';

export class ConsoleAnalyticsService implements IAnalyticsService {
  public trackEvent(eventName: string, properties?: Record<string, unknown>): void {
    logger.info(`[Analytics] Track Event: ${eventName}`, properties);
  }

  public setUserContext(userId: string, properties?: Record<string, unknown>): void {
    logger.info(`[Analytics] Set User Context: ${userId}`, properties);
  }
}
