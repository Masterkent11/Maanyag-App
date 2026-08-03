# 11 — NAMING CONVENTIONS & IDENTIFIER STANDARDS

## Purpose
This document defines exact naming conventions across components, hooks, repositories, UseCases, services, and domain models.

---

## 1. Naming Rules Matrix

| Entity Category | Naming Pattern | Good Examples | Bad Examples (FORBIDDEN) |
| :--- | :--- | :--- | :--- |
| **Components** | `PascalCase.tsx` | `ExpenseCard.tsx`, `HeroSpendingCard.tsx` | `expenseCard.tsx`, `card.tsx`, `Widget.tsx` |
| **Hooks** | `useCamelCase.ts` | `useExpensesQuery.ts`, `useAuth.ts` | `expensesHook.ts`, `getExpenses.ts` |
| **Repository Interface** | `I[Feature]Repository.ts` | `IExpenseRepository.ts`, `IBudgetRepository.ts` | `expenseRepo.ts`, `Repository.ts` |
| **Repository Impl** | `SQLite[Feature]Repository.ts` | `SQLiteExpenseRepository.ts` | `ExpenseRepoImpl.ts`, `sqlite.ts` |
| **UseCase Class** | `[Verb][Feature]UseCase.ts` | `CreateExpenseUseCase.ts`, `ExportPdfUseCase.ts` | `ExpenseUseCase.ts`, `doExpense.ts` |
| **Domain Services** | `[Feature][Role].ts` | `AnalyticsCalculator.ts`, `ExportService.ts` | `mathUtils.ts`, `helper.ts` |
| **Validation Schema** | `[feature]Schema.ts` | `expenseSchema.ts`, `authSchema.ts` | `validator.ts`, `schema1.ts` |
| **Stylesheets** | `[feature].styles.ts` | `expense.styles.ts`, `analytics.styles.ts` | `styles.ts`, `css.ts` |
