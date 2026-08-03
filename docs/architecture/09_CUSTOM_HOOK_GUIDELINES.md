# 09 — CUSTOM HOOK GUIDELINES & ORCHESTRATION

## Purpose
This document defines the rules for writing custom application hooks within `src/features/*/hooks/` and `src/core/hooks/`.

## Scope
Applies to all application state hooks, React Query queries/mutations, and UI orchestration hooks across the repository.

## Role of Custom Hooks
Hooks serve strictly as **Application Orchestrators**. They bridge presentation components with Application UseCases, TanStack React Query, and Zustand stores.

## Mandatory Hook Rules

### What Belongs Inside Hooks
- ✅ Instantiating UseCases and passing repository dependencies.
- ✅ TanStack React Query `useQuery` and `useMutation` definitions.
- ✅ Subscribing to Zustand UI store selectors.
- ✅ Managing form state using `react-hook-form`.
- ✅ Accessing system theme via `useAppTheme()`.

### What Is Strictly FORBIDDEN Inside Hooks
- ❌ **No Direct Database Code**: Never write raw SQLite execution strings or Supabase queries inside hooks.
- ❌ **No UI / JSX**: Never return React Native JSX elements (`<View>`, `<Text>`) from hooks.
- ❌ **No Business Calculations**: Never write mathematical aggregation formulas, date range filters, or chart mathematical splines inside hooks. Delegate all computation to UseCases or Domain Services!
- ❌ **No Heavy Image or Document Logic**: Never perform image manipulation or OCR parsing directly inside hook files.

### Strict Limits
- **Maximum File Length**: 100 Lines.
- If a hook exceeds 100 lines, split it into smaller focused hooks (e.g. separate query hook from mutation hook).

## Standard Hook Pattern

```typescript
// src/features/expenses/hooks/useExpensesQuery.ts
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../auth/hooks/useAuth';
import { useExpenseRepository } from '../repositories/ExpenseRepository';
import { GetExpensesUseCase } from '../usecases/GetExpensesUseCase';
import { Expense } from '../domain/Expense';

export function useExpensesQuery() {
  const user = useAuth((s) => s.user);
  const repo = useExpenseRepository();

  const query = useQuery<Expense[]>({
    queryKey: ['expenses', user?.id],
    queryFn: () => {
      if (!user?.id) return [];
      const useCase = new GetExpensesUseCase(repo);
      return useCase.execute(user.id);
    },
    enabled: !!user?.id,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });

  return {
    expenses: query.data || [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
```

## Best Practices
- Return clean, simplified object interfaces from custom hooks rather than raw React Query result wrappers.
- Keep hook dependencies minimal and explicit.

## Common Mistakes
- Writing 300 lines of state transformation logic inside a custom hook file.
- Creating a hook that directly imports `expo-sqlite` and runs SQL transactions.

## Enterprise Recommendations
Ensure hooks remain pure orchestration layers. If a hook starts managing complex business logic, immediately refactor that logic into an isolated UseCase or Domain Service.
