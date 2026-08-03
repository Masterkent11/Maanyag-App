# 11 — USECASE GUIDELINES & SPECIFICATION

## Purpose
This document defines the strict architectural standards for UseCases within `src/features/*/usecases/`.

## Scope
Applies to all application UseCase classes across all feature slices.

## Definition & Responsibility
A **UseCase** (Command or Query) represents a single discrete business workflow or user intention (e.g. `CreateExpenseUseCase`, `GetAnalyticsSummaryUseCase`, `ScanReceiptUseCase`).

## Mandatory UseCase Rules

1. **Single Responsibility**: Each UseCase class must implement exactly ONE public method named `execute()`.
2. **Framework Isolation**: UseCases MUST NOT import React, React Native, Expo, StyleSheet, or database SDKs.
3. **Dependency Inversion**: UseCases must accept repository contracts (`IExpenseRepository`) via constructor injection, never instantiating concrete database implementations internally.
4. **Strict Metric Limits**:
   - **Maximum File Length**: 80 Lines.
   - If a UseCase exceeds 80 lines, extract domain math algorithms into a pure Domain Service (`services/`).

## Standard UseCase Structure

```typescript
// src/features/analytics/usecases/GetAnalyticsSummaryUseCase.ts
import { Expense } from '../../expenses/domain/Expense';
import { ExpenseRepository } from '../../expenses/repositories/ExpenseRepository';
import { AnalyticsSummary, Timeframe } from '../domain/AnalyticsSummary';
import { AnalyticsCalculator } from '../services/AnalyticsCalculator';

export class GetAnalyticsSummaryUseCase {
  constructor(private expenseRepo: ExpenseRepository) {}

  async execute(userId: string, timeframe: Timeframe = 'Month'): Promise<AnalyticsSummary> {
    if (!userId) {
      throw new Error('User ID is required to generate analytics summary.');
    }

    const expenses: Expense[] = await this.expenseRepo.getExpenses(userId);
    return AnalyticsCalculator.calculateSummary(expenses, timeframe);
  }
}
```

## Allowed
- Validating business input constraints inside `execute()`.
- Coordinating multiple domain services and repositories to complete a business workflow.
- Returning pure domain entities or DTOs.

## Forbidden
- ❌ **No UI Imports**: Never import `react`, `react-native`, `StyleSheet`, or UI icons.
- ❌ **No Database Direct Execution**: Never write `db.runAsync()` or `supabase.from()` inside UseCases.
- ❌ **No Direct Instantiation**: Never write `private repo = new SQLiteExpenseRepository()`. Always inject via constructor!

## Best Practices
- Keep UseCases lean and declarative.
- Write direct Vitest unit tests for every UseCase covering success and edge-case failure paths.

## Common Mistakes
- Putting UI alert dialog triggers (`Alert.alert()`) inside UseCases. Errors must be thrown as pure domain exceptions to be caught by UI or hook layers.
- Combining create, read, update, and delete into a single mega-UseCase class. Create dedicated files (`CreateExpenseUseCase`, `DeleteExpenseUseCase`).

## Enterprise Recommendations
UseCases represent the explicit user stories of your application. Looking at the `usecases/` folder of a feature should immediately tell a developer everything that feature can do.
