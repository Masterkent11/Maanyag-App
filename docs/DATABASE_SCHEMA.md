# DATABASE SCHEMA: Maanyag (Local SQLite & Supabase PostgreSQL)

Maanyag uses **Expo SQLite** for local zero-latency storage and **Supabase PostgreSQL** for cloud backup and sync.

---

## Local SQLite Schema

### 1. `users`
```sql
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY NOT NULL,
  email TEXT,
  display_name TEXT,
  is_anonymous INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

### 2. `expenses`
```sql
CREATE TABLE IF NOT EXISTS expenses (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL,
  receipt_id TEXT,
  title TEXT NOT NULL,
  amount REAL NOT NULL,
  category TEXT NOT NULL,
  date TEXT NOT NULL,
  is_utility INTEGER NOT NULL DEFAULT 0,
  notes TEXT,
  sync_status TEXT NOT NULL DEFAULT 'PENDING', -- PENDING, QUEUED, SYNCED, FAILED
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (receipt_id) REFERENCES receipts(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_expenses_user_date ON expenses(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_expenses_sync ON expenses(sync_status);
```

### 3. `receipts`
```sql
CREATE TABLE IF NOT EXISTS receipts (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL,
  original_image_path TEXT NOT NULL,
  webp_image_path TEXT NOT NULL,
  raw_ocr_text TEXT,
  parsed_json TEXT, -- Serialized structured data
  merchant TEXT,
  amount REAL,
  date TEXT,
  due_date TEXT,
  reference_number TEXT,
  fingerprint TEXT UNIQUE, -- SHA256(merchant + amount + ref_num + date)
  confidence_score REAL DEFAULT 0.0,
  sync_status TEXT NOT NULL DEFAULT 'PENDING',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_receipts_fingerprint ON receipts(fingerprint);
CREATE INDEX IF NOT EXISTS idx_receipts_merchant ON receipts(merchant);
```

### 4. `bill_reminders`
```sql
CREATE TABLE IF NOT EXISTS bill_reminders (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL,
  expense_id TEXT,
  biller_name TEXT NOT NULL,
  account_number TEXT,
  amount REAL NOT NULL,
  due_date TEXT NOT NULL,
  notification_id TEXT,
  status TEXT NOT NULL DEFAULT 'PENDING', -- PENDING, PAID, OVERDUE
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 5. `sync_queue`
```sql
CREATE TABLE IF NOT EXISTS sync_queue (
  id TEXT PRIMARY KEY NOT NULL,
  entity_type TEXT NOT NULL, -- 'expense', 'receipt', 'reminder'
  entity_id TEXT NOT NULL,
  action TEXT NOT NULL, -- 'INSERT', 'UPDATE', 'DELETE'
  payload TEXT NOT NULL, -- JSON blob
  attempts INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,
  status TEXT NOT NULL DEFAULT 'QUEUED', -- QUEUED, SYNCING, FAILED, ARCHIVED
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_sync_queue_status ON sync_queue(status, created_at ASC);
```

---

## Supabase PostgreSQL Schema & Row Level Security (RLS)

```sql
-- PostgreSQL Tables mirror SQLite schema with Supabase auth.users references
CREATE TABLE public.expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  receipt_id UUID,
  title TEXT NOT NULL,
  amount NUMERIC(12, 2) NOT NULL,
  category TEXT NOT NULL,
  date TIMESTAMPTZ NOT NULL,
  is_utility BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own expenses"
  ON public.expenses
  FOR ALL USING (auth.uid() = user_id);
```
