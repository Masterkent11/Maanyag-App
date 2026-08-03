# 10 — DOMAIN MODELS & ENTITY DESIGN

## Purpose
This document specifies the rules for defining Domain Entities, Value Objects, and Data Transfer Objects (DTOs) within `src/features/*/domain/`.

## Scope
Applies to all core business entities across all application slices (`Expense`, `Receipt`, `AnalyticsSummary`, `ChartPoint`, `CategoryBreakdown`, `Budget`, `Reminder`).

## Core Domain Principles
1. **Framework Independence**: Domain entities must be pure TypeScript structures. They MUST NOT contain imports from React, React Native, Expo, SQLite, Supabase, or any third-party UI framework.
2. **Immutability & Purity**: Domain models represent core business concepts and must enforce data integrity and invariants.
3. **Decoupled from Database**: Entity property names must reflect business terminology (`createdAt`, `userId`, `totalSpent`), never database column names (`created_at_utc`, `usr_id_fk`).

## Allowed
- Standard TypeScript `interface`, `type`, `enum`, or pure class definitions.
- Helper functions on domain objects that evaluate business invariants (e.g. `isOverBudget(budget: Budget): boolean`).
- Utility mappers for pure domain DTO conversions.

## Forbidden
- ❌ **No UI Imports**: Never import React components or styling tokens in domain files.
- ❌ **No Database Annotations**: Never decorate domain entities with ORM annotations or SQL decorators.
- ❌ **No Side Effects**: Methods on domain entities must be pure and free of I/O operations (No `fetch()`, No `db.exec()`).

## Code Example: Pure Domain Model

```typescript
// src/features/expenses/domain/Expense.ts

export type CategoryType =
  | 'Electricity'
  | 'Water'
  | 'Internet'
  | 'Grocery'
  | 'Food'
  | 'Transportation'
  | 'Shopping'
  | 'Healthcare'
  | 'Education'
  | 'Entertainment'
  | 'Others';

export interface InvoiceAttachment {
  uri: string;
  fileName: string;
  mimeType: string;
  fileSize?: number;
}

export interface Expense {
  id: string;
  userId: string;
  title: string;
  amount: number;
  date: string; // ISO 8601 YYYY-MM-DD
  category: CategoryType;
  isUtility: boolean;
  attachment?: InvoiceAttachment | null;
  createdAt: string;
  updatedAt: string;
}

export function isValidExpense(expense: Partial<Expense>): boolean {
  return !!(
    expense.title &&
    expense.title.trim().length > 0 &&
    typeof expense.amount === 'number' &&
    expense.amount > 0 &&
    expense.category
  );
}
```

## Best Practices
- Model domain concepts strictly using business domain terminology agreed upon by product constraints.
- Value objects should be immutable (`as const` or `readonly`).

## Common Mistakes
- Including UI display formatted strings (e.g. `formattedAmount: "₱1,250.00"`) inside core domain entities. Formatting belongs to presentation components.
- Storing database primary key auto-increment numbers when domain uses UUID strings.

## Enterprise Recommendations
Protect the domain layer as the most stable and sacred part of the codebase. It should change only when business rules change, never because a UI framework or database library was updated.
