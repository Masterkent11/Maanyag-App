# 16 — NAVIGATION GUIDELINES & EXPO ROUTER ARCHITECTURE

## Purpose
This document defines navigation architecture, file-based routing patterns, and modal presentation standards using Expo Router (`expo-router`).

## Scope
Applies to root layout navigation (`src/app/_layout.tsx`), bottom tabs (`src/app/(tabs)/_layout.tsx`), stack screens, and modal routes.

## Routing Directory Topology

```
src/app/
├── _layout.tsx                 # Root layout stack (Auth, Subscription, Tabs, Modals)
├── index.tsx                   # Entry splash redirector
├── auth/                       # Auth screens stack
│   ├── login.tsx
│   └── register.tsx
├── subscription/               # Subscription & Paywall stack
│   └── paywall.tsx
├── expenses/                   # Full-screen modal routes
│   └── add.tsx                 # Expense creation screen
└── (tabs)/                     # Bottom Tab Navigator
    ├── _layout.tsx             # Tab bar configuration & custom icons
    ├── index.tsx               # Discover Tab (Dashboard Screen)
    ├── vault.tsx               # Receipts Tab
    ├── scan.tsx                # Camera / OCR Tab
    ├── expenses.tsx            # Stats / Analytics Screen
    └── reminders.tsx           # Profile / Reminders Tab
```

## Navigation Architecture Principles
1. **Thin Route Files**: Files in `src/app/` MUST be thin route wrappers (Max 30 lines). They must NOT contain inline UI layouts or complex hooks. They simply import and render feature screen components.
2. **Typed Route Parameters**: Route parameters passed via Expo Router hooks (`useLocalSearchParams()`) must be strictly type-casted and validated against Zod schemas.
3. **No Direct Navigation Side-Effects in Domain**: Business logic, UseCases, and Domain Services must NEVER import or trigger router navigation (`router.push()`). Navigation triggers belong strictly in presentation button handlers or application hook callbacks.

## Standard Route File Example

```typescript
// src/app/(tabs)/expenses.tsx
import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExpensesQuery } from '../../features/expenses/hooks/useExpensesQuery';
import { ExpenseListHeader } from '../../features/expenses/components/ExpenseListHeader';
import { AnalyticsSection } from '../../features/analytics/components/AnalyticsSection';
import { ExpenseList } from '../../features/expenses/components/ExpenseList';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { expenseStyles } from '../../features/expenses/styles/expense.styles';

export default function ExpensesTabScreen() {
  const { themeColors } = useAppTheme();
  const { expenses, isLoading } = useExpensesQuery();

  return (
    <SafeAreaView style={[expenseStyles.container, { backgroundColor: themeColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <ExpenseListHeader />
        <AnalyticsSection expenses={expenses} />
        <ExpenseList data={expenses} isLoading={isLoading} />
      </ScrollView>
    </SafeAreaView>
  );
}
```

## Allowed
- Defining tab bar icons and floating action buttons in `src/app/(tabs)/_layout.tsx`.
- Navigating programmatically using `router.push('/expenses/add')` or `router.back()` inside component event handlers.

## Forbidden
- ❌ **No UI Trees in Route Files**: Writing 200 lines of JSX layout directly inside `src/app/(tabs)/index.tsx`. Move layout into feature components!
- ❌ **No Router Imports in Domain**: Importing `expo-router` inside UseCases or Repositories.

## Best Practices
- Use `presentation: 'fullScreenModal'` or `presentation: 'modal'` in stack configuration for modal screens.
- Keep deep link paths clean and predictable.

## Common Mistakes
- Hardcoding un-typed query string parameters throughout navigation calls.
- Creating custom navigation stacks outside of Expo Router conventions.

## Enterprise Recommendations
Maintain strict separation between route definition (`src/app/`) and feature presentation components (`src/features/*/components/`). This makes testing screens in isolation straightforward and clean.
