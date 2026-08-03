# 25 — TESTING GUIDELINES & AUTOMATED SUITE SPECIFICATION

## Purpose
This document defines testing philosophy, test organization, Vitest configuration (`vitest.config.ts`), and unit testing standards across the Maanyag repository.

## Scope
Applies to Domain Services, UseCases, Repositories, Domain Entities, Mappers, and Custom Utility functions.

## Testing Architecture & Taxonomy

```
[ Domain Entities & Validation ] ----> 100% Pure Vitest Unit Tests
[ Domain Services (Calculators) ] --> 100% Pure Vitest Unit Tests
[ Application UseCases ] -----------> 100% Mock Repository Unit Tests
[ Data Mappers & Utils ] ----------> 100% Pure Vitest Unit Tests
```

## Test Runner Configuration (`vitest.config.ts`)
Vitest is configured at the repository root to execute unit tests instantaneously without bundling native mobile dependencies.

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
});
```

## Mandatory Testing Rules

1. **Deterministic Unit Testing**: Domain Services and UseCases MUST be covered by pure unit tests that execute in milliseconds.
2. **Colocation Principle**: Test files MUST be colocated directly beside the source file they verify.
   - Source: `src/features/analytics/services/AnalyticsCalculator.ts`
   - Test: `src/features/analytics/services/AnalyticsCalculator.test.ts`
3. **No Flaky Tests**: Tests must be 100% deterministic and free of external network calls (`fetch`, Supabase API). Use in-memory mocks for repositories!

## Standard Test Suite Example (`AnalyticsCalculator.test.ts`)

```typescript
import { describe, it, expect } from 'vitest';
import { AnalyticsCalculator } from './AnalyticsCalculator';
import { Expense } from '../../expenses/domain/Expense';

describe('AnalyticsCalculator Service', () => {
  const mockExpenses: Expense[] = [
    {
      id: '1',
      userId: 'user-1',
      title: 'Electricity Bill',
      amount: 2500,
      date: '2026-08-01',
      category: 'Electricity',
      isUtility: true,
      createdAt: '2026-08-01T00:00:00Z',
      updatedAt: '2026-08-01T00:00:00Z',
    },
    {
      id: '2',
      userId: 'user-1',
      title: 'Grocery Items',
      amount: 1500,
      date: '2026-08-02',
      category: 'Grocery',
      isUtility: false,
      createdAt: '2026-08-02T00:00:00Z',
      updatedAt: '2026-08-02T00:00:00Z',
    },
  ];

  it('correctly calculates total spent and average expense', () => {
    const summary = AnalyticsCalculator.calculateSummary(mockExpenses, 'Month');

    expect(summary.totalSpent).toBe(4000);
    expect(summary.averageExpense).toBe(2000);
    expect(summary.highestExpense?.title).toBe('Electricity Bill');
  });

  it('correctly sorts top categories by percentage share', () => {
    const summary = AnalyticsCalculator.calculateSummary(mockExpenses, 'Month');

    expect(summary.topCategories.length).toBe(2);
    expect(summary.topCategories[0].category).toBe('Electricity');
    expect(summary.topCategories[0].percentage).toBe(63); // 2500 / 4000 * 100 = 62.5% -> 63%
  });
});
```

## Allowed
- Mocking repository contracts using Vitest mock objects (`vi.fn()`).
- Testing Zod form validation schemas against edge-case inputs.

## Forbidden
- ❌ **No Skipping Tests**: Never commit broken or commented-out test assertions to bypass CI checks.
- ❌ **No Network Requests in Unit Tests**: Never execute real Supabase DB or Cloudinary network requests inside unit tests.

## Best Practices
- Execute `npx vitest run` before every commit to verify zero regressions.
- Follow the Arrange-Act-Assert (AAA) testing pattern explicitly.

## Common Mistakes
- Writing integration tests that require a live SQLite native device bridge inside Node Vitest runners.
- Asserting un-ordered array items without sorting first.

## Enterprise Recommendations
Maintain a fast, resilient unit test suite. If a test fails, fix the underlying code contract immediately; never delete or comment out the failing test assertion.
