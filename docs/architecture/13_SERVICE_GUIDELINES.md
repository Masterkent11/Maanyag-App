# 13 — DOMAIN SERVICE GUIDELINES & CALCULATION ENGINES

## Purpose
This document defines the rules for writing Domain Services and calculation engines within `src/features/*/services/` and `src/core/services/`.

## Scope
Applies to all mathematical calculation modules, analytics engines, export generators, and domain transformation algorithms across the repository.

## Responsibilities of Domain Services
Domain Services contain reusable domain logic that does not naturally belong inside a single Domain Entity.
Examples include:
- `AnalyticsCalculator.ts`: Computing spending summaries, trend points, category breakdowns, averages, and cashflows.
- `ExportService.ts`: Generating CSV text strings and HTML payloads for PDF rendering.
- `OCRParserService.ts`: Parsing raw text lines into structured receipt line items.

## Mandatory Rules for Domain Services

1. **Pure TypeScript Functions / Static Classes**: Services must consist of pure, deterministic functions or static classes with zero side-effects.
2. **Zero Framework Dependencies**: Services MUST NOT import React, React Native, Expo, SQLite, or UI styling tokens.
3. **100% Deterministic Testing**: Given the same input domain data, a service must ALWAYS return the exact same output.
4. **Strict Limit**: Maximum file length is 150 Lines.

## Standard Domain Service Example

```typescript
// src/features/analytics/services/AnalyticsCalculator.ts
import { Expense } from '../../expenses/domain/Expense';
import { ChartPoint } from '../domain/ChartPoint';
import { CategoryBreakdownItem } from '../domain/CategoryBreakdown';
import { AnalyticsSummary, Timeframe } from '../domain/AnalyticsSummary';

export class AnalyticsCalculator {
  public static calculateSummary(expenses: Expense[], timeframe: Timeframe): AnalyticsSummary {
    const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const averageExpense = expenses.length > 0 ? totalSpent / expenses.length : 0;

    const highestExpense = expenses.length > 0
      ? expenses.reduce((prev, current) => (prev.amount > current.amount ? prev : current))
      : null;

    const topCategories = this.calculateCategoryBreakdown(expenses, totalSpent);
    const trendPoints = this.calculateTrendPoints(expenses, timeframe);

    return {
      totalSpent,
      averageExpense,
      highestExpense,
      topCategories,
      trendPoints,
    };
  }

  private static calculateCategoryBreakdown(expenses: Expense[], totalSpent: number): CategoryBreakdownItem[] {
    const map = new Map<string, number>();
    expenses.forEach((e) => {
      map.set(e.category, (map.get(e.category) || 0) + e.amount);
    });

    return Array.from(map.entries())
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }

  private static calculateTrendPoints(expenses: Expense[], timeframe: Timeframe): ChartPoint[] {
    return expenses.map((e) => ({
      timestamp: new Date(e.date).getTime(),
      value: e.amount,
      label: new Date(e.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    }));
  }
}
```

## Best Practices
- Thoroughly cover every Domain Service with isolated unit tests (`AnalyticsCalculator.test.ts`).
- Prefer static pure functions over stateful service instances.

## Common Mistakes
- Writing calculation algorithms inside React `useMemo` blocks in visual components.
- Adding SQLite query logic inside a domain calculator.

## Enterprise Recommendations
Domain Services are the heart of your business intellectual property. Keep them pure, highly readable, and thoroughly unit tested.
