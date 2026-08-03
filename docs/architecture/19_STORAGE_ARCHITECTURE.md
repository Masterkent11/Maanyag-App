# 19 — STORAGE ARCHITECTURE & DATABASE SCHEMAS

## Purpose
This document defines local database schema management, SQLite table migrations, file system storage rules, and AsyncStorage caching parameters in `src/infrastructure/`.

## Scope
Applies to Expo SQLite (`expo-sqlite`), AsyncStorage (`@react-native-async-storage/async-storage`), Expo FileSystem (`expo-file-system`), and Supabase cloud storage bindings.

## Local Storage Tiering Architecture

| Storage Engine | Technology | Purpose | Content Type |
| :--- | :--- | :--- | :--- |
| **Relational DB** | Expo SQLite | Primary local data store | Expenses, Receipts, Budgets, Reminders, Sync Queue |
| **Key-Value Store**| Async Storage | Light client preferences | Theme mode preference, active user session tokens |
| **File System** | Expo FileSystem | Binary document vault | Cached invoice PDFs, captured receipt images |

## SQLite Table Definitions & Migrations (`src/infrastructure/database/`)

### 1. `expenses` Table
```sql
CREATE TABLE IF NOT EXISTS expenses (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  amount REAL NOT NULL,
  date TEXT NOT NULL,
  category TEXT NOT NULL,
  is_utility INTEGER NOT NULL DEFAULT 0,
  attachment_json TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_expenses_user_date ON expenses(user_id, date DESC);
```

### 2. `receipts` Table
```sql
CREATE TABLE IF NOT EXISTS receipts (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL,
  merchant_name TEXT NOT NULL,
  total_amount REAL NOT NULL,
  transaction_date TEXT NOT NULL,
  image_uri TEXT NOT NULL,
  ocr_raw_text TEXT,
  category TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_receipts_user_date ON receipts(user_id, transaction_date DESC);
```

### 3. `sync_queue` Table
```sql
CREATE TABLE IF NOT EXISTS sync_queue (
  id TEXT PRIMARY KEY NOT NULL,
  entity_type TEXT NOT NULL,
  action TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  retry_count INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'PENDING'
);
```

## Mandatory Storage Rules
1. **Always Use Parameterized Binding**: Never concatenate SQL strings manually (e.g. `SELECT * FROM expenses WHERE title = '` + title + `'` is STRICTLY FORBIDDEN). Always use `?` parameter placeholders.
2. **Schema Versioning**: Database migration steps MUST be versioned and executed sequentially during app bootstrap in `src/infrastructure/database/migrations.ts`.
3. **File Path Storage**: Store relative file paths or secure local file URIs in SQLite tables, never raw base64 binary image strings.

## Allowed
- Executing database transactions (`db.withTransactionAsync(...)`) for atomic multi-table writes.
- Clearing temporary cached image files from `FileSystem.cacheDirectory`.

## Forbidden
- ❌ **No Direct SQL Execution in Presentation Layer**: UI components must never import `expo-sqlite` or write SQL statements.
- ❌ **No Storing Sensitive Passwords in AsyncStorage**: Plain text passwords must never be stored in AsyncStorage. Use secure keychains for auth tokens.

## Best Practices
- Define compound SQL indices on frequently queried column pairs (`user_id`, `date`).
- Keep binary image files stored securely in `FileSystem.documentDirectory`.

## Common Mistakes
- Storing base64 image strings directly inside SQLite text columns, causing massive database bloat and severe UI frame drop.
- Forgetting database indexes on date columns used for analytics queries.

## Enterprise Recommendations
Maintain strict migration discipline. Never alter existing database table columns directly without incrementing the database schema version and writing a backward-compatible migration script.
