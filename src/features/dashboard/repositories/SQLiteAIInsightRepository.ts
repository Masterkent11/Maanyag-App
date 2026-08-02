import { getDatabase } from '../../../infrastructure/sqlite/database';
import { SyncQueue } from '../../../core/sync/SyncQueue';
import { logger } from '../../../core/logger';

export interface AIInsightItem {
  id: string;
  userId: string;
  type: string;
  title: string;
  description: string;
  createdAt: string;
}

export class SQLiteAIInsightRepository {
  static async getLatest(userId: string, limit = 5): Promise<AIInsightItem[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<any>(
      `SELECT * FROM ai_insights WHERE user_id = ? ORDER BY created_at DESC LIMIT ?`,
      [userId, limit]
    );

    return rows.map((r) => ({
      id: r.id,
      userId: r.user_id,
      type: r.type,
      title: r.title,
      description: r.description,
      createdAt: r.created_at,
    }));
  }

  static async saveInsight(userId: string, title: string, description: string, type = 'budget_recommendation'): Promise<AIInsightItem> {
    const db = await getDatabase();
    const id = 'insight_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);
    const now = new Date().toISOString();

    await db.runAsync(
      `INSERT INTO ai_insights (id, user_id, type, title, description, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, userId, type, title, description, now]
    );

    const insight: AIInsightItem = { id, userId, type, title, description, createdAt: now };
    await SyncQueue.enqueue('ai_insight', id, 'INSERT', insight as unknown as Record<string, unknown>);
    logger.info('Saved AI insight locally', { title });
    return insight;
  }
}
