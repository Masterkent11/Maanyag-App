import { ISyncRepository } from './ISyncRepository';
import { SyncItem } from '../SyncQueue';
import { getDatabase } from '../../../infrastructure/sqlite/database';
import { logger } from '../../logger';

export class SQLiteSyncRepository implements ISyncRepository {
  async getSyncStatus(entityId: string): Promise<SyncItem | null> {
    if (!entityId) return null;
    try {
      const db = await getDatabase();
      const rows = await db.getAllAsync<any>(
        `SELECT * FROM sync_queue WHERE entity_id = ? OR entity_id LIKE ? ORDER BY created_at DESC LIMIT 1`,
        [entityId, `${entityId}_%`]
      );

      if (rows.length === 0) {
        return null;
      }

      const r = rows[0];
      return {
        id: r.id,
        entityType: r.entity_type,
        entityId: r.entity_id,
        action: r.action,
        payload: r.payload,
        attempts: r.attempts,
        lastError: r.last_error,
        status: r.status,
        createdAt: r.created_at,
        updatedAt: r.updated_at,
      };
    } catch (err) {
      logger.warn('SQLiteSyncRepository failed to query sync status', { entityId, err });
      return null;
    }
  }

  async retrySyncItem(entityId: string): Promise<void> {
    if (!entityId) return;
    try {
      const db = await getDatabase();
      const now = new Date().toISOString();
      await db.runAsync(
        `UPDATE sync_queue SET status = 'QUEUED', attempts = 0, last_error = NULL, updated_at = ? WHERE entity_id = ? OR entity_id LIKE ?`,
        [now, entityId, `${entityId}_%`]
      );
      logger.info('SQLiteSyncRepository re-queued item for retry', { entityId });
    } catch (err) {
      logger.error('SQLiteSyncRepository failed to retry sync item', { entityId, err });
      throw err;
    }
  }
}
