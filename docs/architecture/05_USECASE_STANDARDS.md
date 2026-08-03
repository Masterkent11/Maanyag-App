# 05 — USECASE STANDARDS & WORKFLOW ISOLATION

## Purpose
This document defines how business workflows and single user operations are encapsulated into UseCases within `src/features/*/usecases/`.

---

## 1. Single Responsibility Principle
Every business operation MUST become an isolated UseCase class with a single public `execute()` method.

### Standard UseCase Catalog Examples
- `CreateExpenseUseCase.ts`
- `UpdateExpenseUseCase.ts`
- `DeleteExpenseUseCase.ts`
- `GetExpensesUseCase.ts`
- `GenerateAnalyticsUseCase.ts`
- `CalculateBudgetUseCase.ts`
- `ExportPdfUseCase.ts`
- `ConfirmAndSaveReceiptUseCase.ts`

---

## 2. Mandatory Rules for UseCases
1. **Never Put Workflows in Components**: Components MUST NEVER perform business workflows inline.
2. **Constructor Dependency Injection**: Accept repository contracts (`IExpenseRepository`) via constructor injection.
3. **Framework Isolation**: No imports from `react`, `react-native`, `expo`, or database SDKs.
4. **Metric Limit**: Maximum file length is **150 Lines**.

---

## 3. Standard UseCase Pattern

```typescript
// src/features/expenses/usecases/CreateExpenseUseCase.ts
import { Expense } from '../domain/Expense';
import { IExpenseRepository } from '../repositories/IExpenseRepository';

export class CreateExpenseUseCase {
  constructor(private expenseRepo: IExpenseRepository) {}

  async execute(expense: Expense): Promise<void> {
    if (!expense.title || expense.title.trim().length === 0) {
      throw new Error('Expense title is required.');
    }
    if (expense.amount <= 0) {
      throw new Error('Expense amount must be greater than zero.');
    }

    await this.expenseRepo.save(expense);
  }
}
```
