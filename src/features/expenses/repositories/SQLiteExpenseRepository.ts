import { getDatabase } from '../../../infrastructure/sqlite/database';
import { Expense } from '../domain/Expense';
import { ExpenseRepository } from './ExpenseRepository';
import { SyncQueue } from '../../../core/sync/SyncQueue';
import { logger } from '../../../core/logger';

export class SQLiteExpenseRepository implements ExpenseRepository {
  async getAll(userId: string): Promise<Expense[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<any>(
      'SELECT * FROM expenses WHERE user_id = ? ORDER BY date DESC',
      [userId]
    );

    return rows.map((row: any) => ({
      id: row.id,
      userId: row.user_id,
      receiptId: row.receipt_id,
      title: row.title,
      amount: row.amount,
      category: row.category,
      paymentMethod: row.payment_method || 'Cash',
      date: row.date,
      isUtility: Boolean(row.is_utility),
      notes: row.notes,
      syncStatus: row.sync_status,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  async getById(id: string): Promise<Expense | null> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<any>(
      'SELECT * FROM expenses WHERE id = ?',
      [id]
    );

    if (!row) return null;

    return {
      id: row.id,
      userId: row.user_id,
      receiptId: row.receipt_id,
      title: row.title,
      amount: row.amount,
      category: row.category,
      paymentMethod: row.payment_method || 'Cash',
      date: row.date,
      isUtility: Boolean(row.is_utility),
      notes: row.notes,
      syncStatus: row.sync_status,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  async create(expense: Omit<Expense, 'createdAt' | 'updatedAt' | 'syncStatus'>): Promise<Expense> {
    const db = await getDatabase();
    const now = new Date().toISOString();
    const newExpense: Expense = {
      ...expense,
      paymentMethod: expense.paymentMethod || 'Cash',
      syncStatus: 'PENDING',
      createdAt: now,
      updatedAt: now,
    };

    if (newExpense.attachment) {
      await db.runAsync(
        `INSERT INTO expense_attachments (id, expense_id, uri, mime_type, file_name, file_size, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          newExpense.attachment.id,
          newExpense.id,
          newExpense.attachment.uri,
          newExpense.attachment.mimeType,
          newExpense.attachment.fileName,
          newExpense.attachment.fileSize,
          newExpense.attachment.createdAt || now,
        ]
      );
    }

    await db.runAsync(
      `INSERT INTO expenses (id, user_id, receipt_id, title, amount, category, payment_method, date, is_utility, notes, sync_status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?, ?)`,
      [
        newExpense.id,
        newExpense.userId,
        newExpense.receiptId || null,
        newExpense.title,
        newExpense.amount,
        newExpense.category,
        newExpense.paymentMethod,
        newExpense.date,
        newExpense.isUtility ? 1 : 0,
        newExpense.notes || null,
        now,
        now,
      ]
    );

    await SyncQueue.enqueue('expense', newExpense.id, 'INSERT', newExpense as unknown as Record<string, unknown>);
    logger.info('Created expense record locally in SQLite and queued sync', { id: newExpense.id, hasAttachment: !!newExpense.attachment });
    return newExpense;
  }

  async update(id: string, updates: Partial<Expense>): Promise<Expense> {
    const db = await getDatabase();
    const existing = await this.getById(id);
    if (!existing) throw new Error(`Expense ${id} not found`);

    const updated: Expense = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
      syncStatus: 'PENDING',
    };

    await db.runAsync(
      `UPDATE expenses SET title = ?, amount = ?, category = ?, payment_method = ?, date = ?, is_utility = ?, notes = ?, sync_status = 'PENDING', updated_at = ?
       WHERE id = ?`,
      [
        updated.title,
        updated.amount,
        updated.category,
        updated.paymentMethod || 'Cash',
        updated.date,
        updated.isUtility ? 1 : 0,
        updated.notes || null,
        updated.updatedAt,
        id,
      ]
    );

    await SyncQueue.enqueue('expense', id, 'UPDATE', updated as unknown as Record<string, unknown>);
    return updated;
  }

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
    await SyncQueue.enqueue('expense', id, 'DELETE', { id });
    logger.info('Deleted expense locally and queued sync', { id });
  }

  async getMonthlySummary(userId: string, yearMonth: string): Promise<{ category: string; total: number }[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<{ category: string; total: number }>(
      `SELECT category, SUM(amount) as total 
       FROM expenses 
       WHERE user_id = ? AND strftime('%Y-%m', date) = ? 
       GROUP BY category`,
      [userId, yearMonth]
    );
    return rows;
  }
}
