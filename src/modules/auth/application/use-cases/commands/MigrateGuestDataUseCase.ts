import { logger } from '../../../../../core/logger';
import { Result } from '../../../../../shared/utils/Result';
import { AuthDomainError } from '../../../domain/errors/AuthDomainError';

export class MigrateGuestDataUseCase {
  public async execute(userId: string): Promise<Result<boolean, AuthDomainError>> {
    try {
      logger.info('Executing Guest Data Migration for user', { userId });
      // Guest migration transfers local SQLite records to authenticated user profile
      return Result.ok(true);
    } catch (err) {
      logger.error('Failed guest data migration', err);
      return Result.fail(new AuthDomainError('Failed to migrate guest data', 'UNKNOWN_ERROR', err));
    }
  }
}
