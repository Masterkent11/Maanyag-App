# 17 — QUERY MANAGEMENT & TANSTACK REACT QUERY SPECIFICATION

## Purpose
This document specifies query key structure, caching parameters, optimistic updates, and cache invalidation strategies using TanStack React Query (`@tanstack/react-query`).

## Scope
Applies to all data fetching, caching, and server state updates across all feature modules.

## Central Query Client Configuration
The global query client is configured in `src/shared/query/queryClient.ts` and provided via `AppQueryProvider` in `src/shared/providers/QueryProvider.tsx`.

```typescript
// Standard Query Configuration Tokens
export const QUERY_CONFIG = {
  STALE_TIME_DEFAULT: 1000 * 60 * 5,  // 5 minutes
  STALE_TIME_STATIC: 1000 * 60 * 60, // 1 hour (e.g. announcements, utility constants)
  CACHE_TIME_DEFAULT: 1000 * 60 * 30, // 30 minutes
  RETRY_COUNT: 2,
};
```

## Mandatory Query Key Hierarchy
Query keys MUST be constructed using tuples following the standard hierarchy:
`[featureName, entityType, ...params]`

```typescript
// Query Key Registry Standard
export const QUERY_KEYS = {
  expenses: {
    all: (userId: string) => ['expenses', 'list', userId] as const,
    filtered: (userId: string, timeframe: string) => ['expenses', 'list', userId, timeframe] as const,
    detail: (id: string) => ['expenses', 'detail', id] as const,
  },
  analytics: {
    summary: (userId: string, timeframe: string) => ['analytics', 'summary', userId, timeframe] as const,
  },
  budgets: {
    list: (userId: string) => ['budgets', 'list', userId] as const,
  },
  receipts: {
    all: (userId: string) => ['receipts', 'list', userId] as const,
  },
} as const;
```

## Mutation & Optimistic Update Pattern
Every mutation updating data MUST optimistically update the local query cache to provide instant 60fps UI feedback before background network or SQLite sync completes.

```typescript
// src/features/expenses/hooks/useCreateExpenseMutation.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CreateExpenseUseCase } from '../usecases/CreateExpenseUseCase';
import { useExpenseRepository } from '../repositories/ExpenseRepository';
import { Expense } from '../domain/Expense';

export function useCreateExpenseMutation() {
  const queryClient = useQueryClient();
  const repo = useExpenseRepository();

  return useMutation({
    mutationFn: (newExpense: Expense) => new CreateExpenseUseCase(repo).execute(newExpense),
    onMutate: async (newExpense: Expense) => {
      const queryKey = ['expenses', 'list', newExpense.userId];
      await queryClient.cancelQueries({ queryKey });

      const previousExpenses = queryClient.getQueryData<Expense[]>(queryKey) || [];
      queryClient.setQueryData<Expense[]>(queryKey, (old = []) => [newExpense, ...old]);

      return { previousExpenses };
    },
    onError: (_err, newExpense, context) => {
      if (context?.previousExpenses) {
        queryClient.setQueryData(['expenses', 'list', newExpense.userId], context.previousExpenses);
      }
    },
    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({ queryKey: ['expenses', 'list', variables.userId] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}
```

## Allowed
- Invalidating related query keys upon successful mutations.
- Utilizing `enabled` flag to delay query execution until dependencies (e.g. authenticated `userId`) are ready.

## Forbidden
- ❌ **No Hardcoded Query Keys**: Never write raw strings like `useQuery({ queryKey: ['my_data'] })`. Use the structured `QUERY_KEYS` factory!
- ❌ **No Manual Cache Mutation without Rollback**: Never mutate cache state inside `onMutate` without returning previous state context for error rollback.

## Best Practices
- Keep stale times tuned appropriately for offline-first responsiveness.
- Use selector functions (`select`) to transform query cache outputs if needed.

## Common Mistakes
- Forgeting to invalidate dependent queries (e.g. adding an expense without invalidating analytics summary queries).
- Using arbitrary non-serializable objects inside query key tuples.

## Enterprise Recommendations
Centralize all query keys in explicit query key factory objects. This eliminates cache invalidation key mismatches across features.
