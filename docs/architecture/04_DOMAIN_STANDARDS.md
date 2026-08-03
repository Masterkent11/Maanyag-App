# 04 — DOMAIN STANDARDS & ENTITY DESIGN

## Purpose
This document specifies the rules for defining Domain Entities, Value Objects, Enums, and Repository Contracts in `src/features/*/domain/`.

---

## 1. Domain Layer Anatomy
The Domain Layer consists strictly of:
- **Entities**: Pure TypeScript objects representing business concepts (`Expense`, `Receipt`, `Budget`).
- **Value Objects**: Immutable domain primitives (`Email`, `CurrencyAmount`).
- **Enums & Types**: Category definitions (`CategoryType`, `Timeframe`).
- **Interfaces**: Contracts for repositories and external services.
- **Business Invariant Rules**: Pure functions validating entity validity (`isValidExpense`).

---

## 2. STRICTLY FORBIDDEN in Domain
The Domain Layer MUST be 100% pure TypeScript:
- ❌ **No React**: Never import `react` or use JSX (`import React`).
- ❌ **No React Native**: Never import `react-native` primitives (`View`, `Text`, `StyleSheet`).
- ❌ **No Custom Hooks**: Never import `useState`, `useEffect`, or custom hooks.
- ❌ **No UI Styling**: Never import theme tokens or visual styles.
- ❌ **No Database SDKs**: Never import `expo-sqlite` or `@supabase/supabase-js`.

---

## 3. Standard Domain Entity Structure

```typescript
// src/features/expenses/domain/Expense.ts

export type CategoryType =
  | 'Electricity'
  | 'Water'
  | 'Internet'
  | 'Grocery'
  | 'Food'
  | 'Transportation'
  | 'Shopping'
  | 'Healthcare'
  | 'Education'
  | 'Entertainment'
  | 'Others';

export interface Expense {
  id: string;
  userId: string;
  title: string;
  amount: number;
  date: string; // ISO 8601 YYYY-MM-DD
  category: CategoryType;
  isUtility: boolean;
  createdAt: string;
  updatedAt: string;
}
```
