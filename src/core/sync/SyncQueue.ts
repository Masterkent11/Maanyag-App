import { getDatabase } from '../../infrastructure/sqlite/database';
import { logger } from '../logger';

export interface SyncItem {
  id: string;
  entityType: 'expense' | 'receipt' | 'reminder' | 'budget' | 'notification' | 'profile' | 'ocr_job' | 'ai_insight';
  entityId: string;
  action: 'INSERT' | 'UPDATE' | 'DELETE';
  payload: string;
  attempts: number;
  lastError?: string | null;
  status: 'QUEUED' | 'SYNCING' | 'FAILED' | 'ARCHIVED';
  createdAt: string;
  updatedAt: string;
}

export class SyncQueue {
  static async enqueue(entityType: SyncItem['entityType'], entityId: string, action: SyncItem['action'], payload: Record<string, unknown>): Promise<void> {
    const db = await getDatabase();
    const id = 'sync_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    const now = new Date().toISOString();

    await db.runAsync(
      `INSERT INTO sync_queue (id, entity_type, entity_id, action, payload, attempts, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 0, 'QUEUED', ?, ?)`,
      [id, entityType, entityId, action, JSON.stringify(payload), now, now]
    );

    logger.info('Enqueued sync item', { id, entityType, entityId });
  }

  static async getNextBatch(limit: number = 10): Promise<SyncItem[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<any>(
      `SELECT * FROM sync_queue WHERE status IN ('QUEUED', 'FAILED') AND attempts < 5 ORDER BY created_at ASC LIMIT ?`,
      [limit]
    );

    return rows.map((r: any) => ({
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
    }));
  }

  static async markStatus(id: string, status: SyncItem['status'], error?: string): Promise<void> {
    const db = await getDatabase();
    const now = new Date().toISOString();
    await db.runAsync(
      `UPDATE sync_queue SET status = ?, attempts = attempts + 1, last_error = ?, updated_at = ? WHERE id = ?`,
      [status, error || null, now, id]
    );
  }

  static async remove(id: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM sync_queue WHERE id = ?', [id]);
  }
}
