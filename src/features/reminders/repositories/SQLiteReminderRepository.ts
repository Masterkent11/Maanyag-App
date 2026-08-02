import { getDatabase } from '../../../infrastructure/sqlite/database';
import { logger } from '../../../core/logger';
import { SyncQueue } from '../../../core/sync/SyncQueue';
import { ReminderEntity } from '../domain/ReminderEntity';
import { ReminderRepository } from '../domain/ReminderRepository';

export class SQLiteReminderRepositoryImpl implements ReminderRepository {
  async getAll(userId: string): Promise<ReminderEntity[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<any>(
      `SELECT * FROM bill_reminders WHERE user_id = ? ORDER BY due_date ASC`,
      [userId]
    );

    const now = new Date();
    return rows.map((row) => {
      const due = new Date(row.due_date);
      const diffMs = due.getTime() - now.getTime();
      const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      let status: ReminderEntity['status'] = '7_DAYS';
      if (days <= 0) status = 'DUE_TODAY';
      else if (days <= 3) status = '3_DAYS';

      return {
        id: row.id,
        userId: row.user_id,
        billerName: row.biller_name,
        amount: row.amount,
        dueDate: row.due_date,
        daysRemaining: days,
        paid: Boolean(row.paid),
        isRecurring: Boolean(row.is_recurring),
        frequency: row.frequency || 'monthly',
        status,
      };
    });
  }

  async create(userId: string, billerName: string, amount: number, dueDate: string, isRecurring = false): Promise<ReminderEntity> {
    const db = await getDatabase();
    const id = 'rem_' + Date.now();
    const nowStr = new Date().toISOString();

    await db.runAsync(
      `INSERT INTO bill_reminders (id, user_id, biller_name, amount, due_date, status, paid, is_recurring, frequency, sync_status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'PENDING', 0, ?, 'monthly', 'PENDING', ?, ?)`,
      [id, userId, billerName, amount, dueDate, isRecurring ? 1 : 0, nowStr, nowStr]
    );

    const payload = { id, userId, billerName, amount, dueDate, paid: false, isRecurring };
    await SyncQueue.enqueue('reminder', id, 'INSERT', payload);

    logger.info('Created bill reminder locally', { billerName, dueDate });

    return {
      id,
      userId,
      billerName,
      amount,
      dueDate,
      daysRemaining: 7,
      paid: false,
      isRecurring,
      frequency: 'monthly',
      status: '7_DAYS',
    };
  }

  async togglePaid(id: string, paid: boolean): Promise<void> {
    const db = await getDatabase();
    const nowStr = new Date().toISOString();
    await db.runAsync(
      `UPDATE bill_reminders SET paid = ?, sync_status = 'PENDING', updated_at = ? WHERE id = ?`,
      [paid ? 1 : 0, nowStr, id]
    );
    await SyncQueue.enqueue('reminder', id, 'UPDATE', { id, paid, updatedAt: nowStr });
  }

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM bill_reminders WHERE id = ?', [id]);
    await SyncQueue.enqueue('reminder', id, 'DELETE', { id });
  }
}

export const SQLiteReminderRepository = new SQLiteReminderRepositoryImpl();
