# 06 — FEATURE MODULE STANDARD & SPECIFICATION

## Purpose
This document establishes the mandatory architectural specification for creating, structuring, and maintaining feature modules within `src/features/`.

## Scope
Applies to all existing features (`analytics`, `auth`, `budgets`, `dashboard`, `expenses`, `receipts`, `reminders`, `scanner`, `settings`) and any new feature module introduced into the Maanyag codebase.

## Standard Feature Directory Layout
Every feature module MUST contain the following 9 sub-directories (or omit only if zero domain assets exist for that category):

```
src/features/<feature-name>/
├── components/                 # Presentation UI components (Max 150 lines per file)
├── domain/                     # Domain Entities, Value Objects, & DTO Interfaces
├── hooks/                      # Application hooks wrapping UseCases & React Query (Max 100 lines)
├── mappers/                    # Data Mappers (DB Row <-> Domain Model)
├── repositories/               # Repository interfaces (I[Feature]Repository.ts) & SQLite/Supabase implementations
├── services/                   # Pure domain calculation services & algorithms
├── store/                      # Zustand client UI state stores
├── styles/                     # Theme-driven stylesheets (consuming useAppTheme())
└── usecases/                   # Pure UseCase classes implementing single business workflows (Max 80 lines)
```

## Feature Lifecycle & Anatomy

### 1. Domain Definition First
Define domain entities in `domain/` before writing any UI or storage logic.
```typescript
// src/features/budgets/domain/Budget.ts
export interface Budget {
  id: string;
  userId: string;
  category: string;
  monthlyLimit: number;
  currentSpent: number;
  periodMonth: string; // YYYY-MM
}
```

### 2. Repository Contract Second
Define data access capabilities as pure TypeScript interfaces in `repositories/`.
```typescript
// src/features/budgets/repositories/IBudgetRepository.ts
import { Budget } from '../domain/Budget';

export interface IBudgetRepository {
  getBudgetByCategory(userId: string, category: string): Promise<Budget | null>;
  saveBudget(budget: Budget): Promise<void>;
}
```

### 3. Isolated UseCase Third
Encapsulate the single business scenario inside a UseCase in `usecases/`.
```typescript
// src/features/budgets/usecases/SetBudgetLimitUseCase.ts
import { IBudgetRepository } from '../repositories/IBudgetRepository';
import { Budget } from '../domain/Budget';

export class SetBudgetLimitUseCase {
  constructor(private repo: IBudgetRepository) {}

  async execute(userId: string, category: string, limit: number): Promise<void> {
    if (limit <= 0) throw new Error('Budget limit must be greater than zero.');
    const existing = await this.repo.getBudgetByCategory(userId, category);
    const updated: Budget = {
      id: existing?.id || crypto.randomUUID(),
      userId,
      category,
      monthlyLimit: limit,
      currentSpent: existing?.currentSpent || 0,
      periodMonth: new Date().toISOString().slice(0, 7),
    };
    await this.repo.saveBudget(updated);
  }
}
```

### 4. Custom Hook & UI Presentation Last
Expose the capability to React components using a custom hook in `hooks/`.
```typescript
// src/features/budgets/hooks/useSetBudgetMutation.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SetBudgetLimitUseCase } from '../usecases/SetBudgetLimitUseCase';
import { useBudgetRepository } from '../repositories/BudgetRepository';

export function useSetBudgetMutation() {
  const queryClient = useQueryClient();
  const repo = useBudgetRepository();

  return useMutation({
    mutationFn: ({ userId, category, limit }: { userId: string; category: string; limit: number }) =>
      new SetBudgetLimitUseCase(repo).execute(userId, category, limit),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budgets'] });
    },
  });
}
```

## Allowed
- Creating dedicated sub-components under `components/` to keep component size under 150 lines.
- Writing unit tests colocated in the same feature folder (e.g. `services/AnalyticsCalculator.test.ts`).

## Forbidden
- ❌ Putting feature-specific domain code into `src/shared/`.
- ❌ Creating monolithic files combining domain entities, repositories, and UI components in one file.
- ❌ Importing raw database connections in UI files.

## Best Practices
- Every feature must function as an independent, self-contained vertical slice.
- Test domain logic and UseCases thoroughly using Vitest without rendering UI components.

## Common Mistakes
- Bypassing the UseCase step and writing database calls directly inside custom hooks.
- Scattering feature styles across multiple loose `.ts` files instead of standard `styles/` folder.

## Enterprise Recommendations
Strictly enforce feature isolation. Whenever a feature needs to be added or modified, verify that all 9 folder responsibilities are clearly demarcated.
