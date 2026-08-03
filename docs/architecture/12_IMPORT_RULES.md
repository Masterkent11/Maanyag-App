# 12 — IMPORT RULES & ONE-WAY DEPENDENCY GRAPH

## Purpose
This document defines the strict unidirectional dependency flow across layers to prevent architectural boundary leaks and circular imports.

---

## 1. Unidirectional Layer Flow

```
   Presentation (UI Components)
               ↓
     Application (Hooks / Query)
               ↓
    Domain (UseCases / Services / Entities)
               ↓
    Infrastructure (Repositories / SQLite / Supabase)
```

- **Rule 1**: Imports flow DOWNWARD only. Lower layers MUST NEVER import from higher layers.
- **Rule 2**: Domain layer has ZERO dependencies on UI, React, React Native, or Infrastructure drivers.
- **Rule 3**: Vertical Slice Isolation: Feature A MUST NEVER import internal files of Feature B.

---

## 2. Forbidden Import Examples
- ❌ UI importing Repository implementations (`import { SQLiteExpenseRepository } from ...` in `ExpenseCard.tsx`).
- ❌ UseCase importing React Native components (`import { View } from 'react-native'` in `CreateExpenseUseCase.ts`).
- ❌ Domain Entities importing database SDKs (`import { SQLiteDatabase } from 'expo-sqlite'` in `Expense.ts`).
- ❌ Circular Imports (File A importing File B which imports File A).
