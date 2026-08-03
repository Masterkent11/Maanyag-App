import * as SQLite from 'expo-sqlite';
import { logger } from '../../core/logger';

const DB_NAME = 'maanyag.db';

let dbInstance: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!dbInstance) {
    try {
      dbInstance = await SQLite.openDatabaseAsync(DB_NAME);
      logger.info('Opened SQLite database connection', { dbName: DB_NAME });
    } catch (err) {
      logger.warn('Failed opening primary SQLite database, falling back to memory database', err);
      try {
        dbInstance = await SQLite.openDatabaseAsync(':memory:');
      } catch (memErr) {
        logger.error('Failed opening memory SQLite database', memErr);
        throw memErr;
      }
    }
    await initializeTables(dbInstance);
  }
  return dbInstance;
}

async function initializeTables(db: SQLite.SQLiteDatabase): Promise<void> {
  try {
    await db.execAsync(`
      PRAGMA foreign_keys = ON;

      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY NOT NULL,
        email TEXT,
        display_name TEXT,
        avatar_url TEXT,
        currency TEXT NOT NULL DEFAULT 'PHP',
        language TEXT NOT NULL DEFAULT 'en',
        is_anonymous INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS receipts (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT NOT NULL,
        original_image_path TEXT NOT NULL,
        webp_image_path TEXT NOT NULL,
        cloudinary_url TEXT,
        cloudinary_public_id TEXT,
        pdf_path TEXT,
        pdf_cloudinary_url TEXT,
        raw_ocr_text TEXT,
        parsed_json TEXT,
        merchant TEXT,
        amount REAL,
        category TEXT,
        date TEXT,
        due_date TEXT,
        reference_number TEXT,
        fingerprint TEXT UNIQUE,
        confidence_score REAL DEFAULT 0.0,
        sync_status TEXT NOT NULL DEFAULT 'PENDING',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS expenses (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT NOT NULL,
        receipt_id TEXT,
        title TEXT NOT NULL,
        amount REAL NOT NULL,
        category TEXT NOT NULL,
        payment_method TEXT NOT NULL DEFAULT 'Cash',
        date TEXT NOT NULL,
        is_utility INTEGER NOT NULL DEFAULT 0,
        notes TEXT,
        sync_status TEXT NOT NULL DEFAULT 'PENDING',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (receipt_id) REFERENCES receipts(id) ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS budgets (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT NOT NULL,
        category TEXT NOT NULL,
        monthly_limit REAL NOT NULL,
        is_archived INTEGER NOT NULL DEFAULT 0,
        sync_status TEXT NOT NULL DEFAULT 'PENDING',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        UNIQUE(user_id, category)
      );

      CREATE TABLE IF NOT EXISTS bill_reminders (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT NOT NULL,
        expense_id TEXT,
        biller_name TEXT NOT NULL,
        account_number TEXT,
        amount REAL NOT NULL,
        due_date TEXT NOT NULL,
        notification_id TEXT,
        status TEXT NOT NULL DEFAULT 'PENDING',
        paid INTEGER NOT NULL DEFAULT 0,
        is_recurring INTEGER NOT NULL DEFAULT 0,
        frequency TEXT DEFAULT 'monthly',
        sync_status TEXT NOT NULL DEFAULT 'PENDING',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS notifications (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT NOT NULL,
        title TEXT NOT NULL,
        message TEXT NOT NULL,
        read INTEGER NOT NULL DEFAULT 0,
        type TEXT DEFAULT 'system',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS ocr_jobs (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT NOT NULL,
        receipt_id TEXT,
        status TEXT NOT NULL DEFAULT 'completed',
        raw_text TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS ai_insights (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT NOT NULL,
        type TEXT NOT NULL DEFAULT 'budget_recommendation',
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS sync_queue (
        id TEXT PRIMARY KEY NOT NULL,
        entity_type TEXT NOT NULL,
        entity_id TEXT NOT NULL,
        action TEXT NOT NULL,
        payload TEXT NOT NULL,
        attempts INTEGER NOT NULL DEFAULT 0,
        last_error TEXT,
        status TEXT NOT NULL DEFAULT 'QUEUED',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS expense_attachments (
        id TEXT PRIMARY KEY NOT NULL,
        expense_id TEXT NOT NULL,
        uri TEXT NOT NULL,
        mime_type TEXT NOT NULL,
        file_name TEXT NOT NULL,
        file_size INTEGER NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (expense_id) REFERENCES expenses(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_expenses_user_date ON expenses(user_id, date DESC);
      CREATE INDEX IF NOT EXISTS idx_expenses_sync ON expenses(sync_status);
      CREATE INDEX IF NOT EXISTS idx_expense_attachments_expense ON expense_attachments(expense_id);
      CREATE INDEX IF NOT EXISTS idx_receipts_fingerprint ON receipts(fingerprint);
      CREATE INDEX IF NOT EXISTS idx_sync_queue_status ON sync_queue(status, created_at ASC);
      CREATE INDEX IF NOT EXISTS idx_budgets_user ON budgets(user_id);
      CREATE INDEX IF NOT EXISTS idx_reminders_user_due ON bill_reminders(user_id, due_date ASC);
    `);

    try { await db.execAsync('ALTER TABLE receipts ADD COLUMN pdf_path TEXT;'); } catch {}
    try { await db.execAsync('ALTER TABLE receipts ADD COLUMN pdf_cloudinary_url TEXT;'); } catch {}

    logger.info('SQLite tables initialized successfully');
  } catch (error) {
    logger.error('Failed to initialize SQLite tables', error);
    throw error;
  }
}
