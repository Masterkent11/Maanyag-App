# 01 — FOLDER STRUCTURE & FEATURE SLICE SPECIFICATION

## Purpose
This document defines the exact file placement rules and folder layout for the Maanyag repository. No exceptions or custom arbitrary folders are permitted.

---

## 1. Approved Repository Layout

```
src/
├── app/                        # Expo Router screen route wrappers ONLY
├── core/                       # App core services (Config, Sync, Logger, Events)
├── features/                   # Vertical Slice Features
│   ├── analytics/
│   ├── auth/
│   ├── budgets/
│   ├── dashboard/
│   ├── expenses/
│   ├── receipts/
│   ├── reminders/
│   ├── scanner/
│   └── settings/
├── infrastructure/             # Storage engines, SQLite, Supabase, Cloudinary, ML Kit
├── shared/                     # Reusable UI system primitives & design tokens
│   ├── constants/              # Labels, categories, constants
│   ├── providers/              # System Theme & Query providers
│   ├── query/                  # Global Query Keys & Client setup
│   ├── services/               # Shared technical services
│   ├── theme/                  # Theme tokens (colors, spacing, radius, typography, motion)
│   └── ui/                     # Design System Primitives (Button, Card, Input, etc.)
└── types/                      # Global TypeScript type definitions
```

---

## 2. Standard 9-Subdirectory Feature Structure

Every feature slice under `src/features/<feature-name>/` MUST contain ONLY these approved subdirectories:

```
src/features/<feature-name>/
├── components/                 # Presentation UI components ONLY (Max 150 lines)
├── domain/                     # Pure domain entities, value objects, & DTOs
├── hooks/                      # Application hooks wrapping UseCases & React Query (Max 120 lines)
├── mappers/                    # Data Mappers (DB Row <-> Domain Model)
├── repositories/               # Repository interfaces & SQLite/Supabase drivers (Max 200 lines)
├── services/                   # Pure domain calculation services & algorithms (Max 200 lines)
├── store/                      # Zustand client UI state stores
├── styles/                     # Theme-driven stylesheets (Max 120 lines)
├── usecases/                   # Pure UseCase classes executing single workflows (Max 150 lines)
└── validation/                 # Zod validation form schemas
```

### Strict Placement Examples (e.g. `expenses` Feature)
- `src/features/expenses/components/ExpenseCard.tsx`
- `src/features/expenses/domain/Expense.ts`
- `src/features/expenses/hooks/useExpensesQuery.ts`
- `src/features/expenses/repositories/IExpenseRepository.ts`
- `src/features/expenses/repositories/SQLiteExpenseRepository.ts`
- `src/features/expenses/services/ExpenseCalculator.ts`
- `src/features/expenses/usecases/CreateExpenseUseCase.ts`
- `src/features/expenses/validation/expenseSchema.ts`
- `src/features/expenses/styles/expense.styles.ts`

**NO EXCEPTIONS**: Creating folders outside these approved locations or adding random utility scripts outside `services/` or `utils/` is STRICTLY FORBIDDEN.
