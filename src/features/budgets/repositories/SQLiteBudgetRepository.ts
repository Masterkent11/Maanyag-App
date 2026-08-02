import { getDatabase } from '../../../infrastructure/sqlite/database';
import { Budget } from '../domain/Budget';
import { logger } from '../../../core/logger';
import { SyncQueue } from '../../../core/sync/SyncQueue';

export class SQLiteBudgetRepository {
  static async getAll(userId: string): Promise<Budget[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<any>(
      `SELECT b.*, COALESCE(SUM(e.amount), 0) as spent_amount 
       FROM budgets b
       LEFT JOIN expenses e ON e.category = b.category AND e.user_id = b.user_id AND strftime('%Y-%m', e.date) = strftime('%Y-%m', 'now')
       WHERE b.user_id = ? AND b.is_archived = 0
       GROUP BY b.id
       ORDER BY b.created_at DESC`,
      [userId]
    );

    return rows.map((row) => ({
      id: row.id,
      userId: row.user_id,
      category: row.category,
      monthlyLimit: row.monthly_limit,
      spentAmount: row.spent_amount || 0,
      isArchived: Boolean(row.is_archived),
      syncStatus: row.sync_status,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  static async create(budget: Omit<Budget, 'createdAt' | 'updatedAt' | 'syncStatus'>): Promise<Budget> {
    const db = await getDatabase();
    const now = new Date().toISOString();
    const newBudget: Budget = {
      ...budget,
      syncStatus: 'PENDING',
      createdAt: now,
      updatedAt: now,
    };

    await db.runAsync(
      `INSERT INTO budgets (id, user_id, category, monthly_limit, is_archived, sync_status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'PENDING', ?, ?)
       ON CONFLICT(user_id, category) DO UPDATE SET
         monthly_limit = excluded.monthly_limit,
         is_archived = 0,
         sync_status = 'PENDING',
         updated_at = excluded.updated_at`,
      [newBudget.id, newBudget.userId, newBudget.category, newBudget.monthlyLimit, newBudget.isArchived ? 1 : 0, now, now]
    );

    await SyncQueue.enqueue('budget', newBudget.id, 'INSERT', newBudget as unknown as Record<string, unknown>);
    logger.info('Created budget locally in SQLite', { category: newBudget.category });
    return newBudget;
  }

  static async update(id: string, monthlyLimit: number): Promise<void> {
    const db = await getDatabase();
    const now = new Date().toISOString();
    await db.runAsync(
      `UPDATE budgets SET monthly_limit = ?, sync_status = 'PENDING', updated_at = ? WHERE id = ?`,
      [monthlyLimit, now, id]
    );
    await SyncQueue.enqueue('budget', id, 'UPDATE', { id, monthlyLimit, updatedAt: now });
  }

  static async archive(id: string): Promise<void> {
    const db = await getDatabase();
    const now = new Date().toISOString();
    await db.runAsync(
      `UPDATE budgets SET is_archived = 1, sync_status = 'PENDING', updated_at = ? WHERE id = ?`,
      [now, id]
    );
    await SyncQueue.enqueue('budget', id, 'UPDATE', { id, isArchived: true, updatedAt: now });
  }

  static async delete(id: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM budgets WHERE id = ?', [id]);
    await SyncQueue.enqueue('budget', id, 'DELETE', { id });
  }
}
