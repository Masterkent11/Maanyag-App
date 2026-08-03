# 12 — REPOSITORY PATTERN & DATA ACCESS

## Purpose
This document defines the strict Repository Pattern guidelines for data persistence, SQLite interaction, Supabase synchronization, and memory caching across `src/features/*/repositories/`.

## Scope
Applies to all repository interface contracts and concrete database driver implementations in Maanyag.

## Repository Responsibilities & Rules
The Repository is responsible strictly for **Data Access and Mapping**. It translates between raw database storage engines (SQLite rows, Supabase JSON records) and Domain Entities (`Expense`, `Receipt`).

### What Repositories MUST Do
- ✅ Execute CRUD operations against local SQLite database tables or remote Supabase REST endpoints.
- ✅ Map database row snake_case columns (`created_at`, `user_id`) to domain camelCase properties (`createdAt`, `userId`).
- ✅ Handle database connection initialization and error translation.

### What Repositories MUST NEVER Do
- ❌ **No UI Logic**: Repositories must not format currency, construct UI labels, or interact with styles.
- ❌ **No Statistical Computations**: Repositories must not calculate complex analytics, build chart spline points, or generate dashboard KPI summaries.
- ❌ **No Direct Component Invocation**: Repositories must never be called directly from React Native components.

### Strict Limits
- **Maximum Repository File Length**: 150 Lines.
- If data access queries exceed 150 lines, split into dedicated data access mappers or helper classes.

## Standard Repository Contract & Implementation Example

```typescript
// 1. Repository Interface Contract (src/features/expenses/repositories/ExpenseRepository.ts)
import { Expense } from '../domain/Expense';

export interface ExpenseRepository {
  getExpenses(userId: string): Promise<Expense[]>;
  addExpense(expense: Expense): Promise<void>;
  deleteExpense(id: string): Promise<void>;
}
```

```typescript
// 2. Concrete SQLite Implementation (src/features/expenses/repositories/SQLiteExpenseRepository.ts)
import { ExpenseRepository } from './ExpenseRepository';
import { Expense } from '../domain/Expense';
import { SQLiteDatabase } from 'expo-sqlite';

export class SQLiteExpenseRepository implements ExpenseRepository {
  constructor(private db: SQLiteDatabase) {}

  async getExpenses(userId: string): Promise<Expense[]> {
    const rows = await this.db.getAllAsync<any>(
      'SELECT * FROM expenses WHERE user_id = ? ORDER BY date DESC',
      [userId]
    );

    return rows.map((row) => ({
      id: row.id,
      userId: row.user_id,
      title: row.title,
      amount: row.amount,
      date: row.date,
      category: row.category,
      isUtility: Boolean(row.is_utility),
      attachment: row.attachment_json ? JSON.parse(row.attachment_json) : null,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  async addExpense(expense: Expense): Promise<void> {
    await this.db.runAsync(
      `INSERT INTO expenses (id, user_id, title, amount, date, category, is_utility, attachment_json, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        expense.id,
        expense.userId,
        expense.title,
        expense.amount,
        expense.date,
        expense.category,
        expense.isUtility ? 1 : 0,
        expense.attachment ? JSON.stringify(expense.attachment) : null,
        expense.createdAt,
        expense.updatedAt,
      ]
    );
  }

  async deleteExpense(id: string): Promise<void> {
    await this.db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
  }
}
```

## Best Practices
- Always return domain entities from repository methods, never raw database query rows.
- Use parameterized SQL queries (`?`) to prevent SQL injection vulnerabilities.

## Common Mistakes
- Writing a 50-line SQL `GROUP BY` query to format dashboard monthly spending summaries inside a repository. (Data aggregation should happen in pure Domain Services on domain entities).
- Exporting raw Supabase response objects directly to custom hooks.

## Enterprise Recommendations
Always interface repositories through abstract TypeScript contracts (`I[Feature]Repository`). This makes mocking database calls in unit tests effortless and decoupled.
