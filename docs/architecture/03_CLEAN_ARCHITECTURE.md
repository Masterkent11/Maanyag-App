# 03 — CLEAN ARCHITECTURE & DEPENDENCY INVERSION

## Purpose
This document defines the Clean Architecture rules, layer boundary rules, and Dependency Inversion Principle enforcement across the Maanyag codebase.

## Scope
Applies to all software modules, domain abstractions, data access implementations, and UI presentation components.

## Concentric Layer Diagram
```
        +-------------------------------------------------------+
        |                 PRESENTATION LAYER                    |
        |      (React Native UI, Expo Router, Components)       |
        |                           |                           |
        |                           v                           |
        |                 APPLICATION LAYER                     |
        |      (UseCases, Custom Hooks, React Query)            |
        |                           |                           |
        |                           v                           |
        |                    DOMAIN LAYER                       |
        |   (Pure Business Logic, Domain Models, Services)       |
        |                           ^                           |
        |                           |                           |
        |                INFRASTRUCTURE LAYER                   |
        |    (SQLite, Supabase, Cloudinary, ML Kit, Storage)    |
        +-------------------------------------------------------+
```

## Mandatory Dependency Inversion Rules
1. **Inner Layers Know Nothing of Outer Layers**:
   - The **Domain Layer** has zero dependencies on React, React Native, Expo, SQLite, or Supabase.
   - The **Application Layer** depends strictly on Domain interfaces (`IExpenseRepository`), never on concrete Infrastructure implementations.
2. **Infrastructure Implements Domain Interfaces**:
   - Infrastructure repositories (`SQLiteExpenseRepository`) implement contracts defined in the Domain layer (`IExpenseRepository`).
3. **Dependency Injection**:
   - Concrete implementations are injected into UseCases or hooks through dependency providers or factory functions, avoiding direct `new ConcreteRepository()` calls inside UI elements.

## Allowed
- Exporting pure TypeScript interfaces and entities from `domain/`.
- Injecting domain interfaces into UseCase constructors.
- Swapping data persistence layers (e.g., switching from SQLite memory mock to SQLite disk driver) without modifying a single line of domain or UI code.

## Forbidden
- ❌ **No UI Imports in Domain**: Never import `react`, `react-native`, `StyleSheet`, or Lucide icons inside `domain/` or `usecases/`.
- ❌ **No Infrastructure Imports in Domain**: Never import `@supabase/supabase-js`, `expo-sqlite`, or `async-storage` inside `domain/` or `usecases/`.
- ❌ **No Concrete Infrastructure Dependency in UseCases**: Never write `class GetExpensesUseCase { private repo = new SQLiteExpenseRepository(); }`. Always inject via interface `constructor(private repo: IExpenseRepository)`.

## Code Example: Dependency Inversion Violation vs Fix

### ❌ VIOLATION (Tightly Coupled to Infrastructure)
```typescript
// src/features/expenses/usecases/GetExpensesUseCase.ts
import { SQLiteExpenseRepository } from '../repositories/SQLiteExpenseRepository'; // DIRECT INFRA IMPORT

export class GetExpensesUseCase {
  private repo = new SQLiteExpenseRepository(); // HARDCODED CONCRETE INSTANTIATION

  async execute() {
    return this.repo.getAllFromSQLite();
  }
}
```

### ✅ CLEAN ARCHITECTURE (Dependency Inverted)
```typescript
// 1. Domain Interface (src/features/expenses/repositories/IExpenseRepository.ts)
import { Expense } from '../domain/Expense';

export interface IExpenseRepository {
  getAll(userId: string): Promise<Expense[]>;
}

// 2. UseCase (src/features/expenses/usecases/GetExpensesUseCase.ts)
import { IExpenseRepository } from '../repositories/IExpenseRepository'; // INTERFACE ONLY
import { Expense } from '../domain/Expense';

export class GetExpensesUseCase {
  constructor(private expenseRepo: IExpenseRepository) {} // INJECTED VIA CONTRACT

  async execute(userId: string): Promise<Expense[]> {
    return this.expenseRepo.getAll(userId);
  }
}
```

## Best Practices
- Keep domain entities completely pure without annotations or database column decorators.
- Define explicit DTO mappers when converting raw SQL queries or HTTP payloads into domain models.

## Common Mistakes
- Importing React `useState` or `useMemo` inside domain calculator services.
- Leaking Supabase database table column names (e.g. `created_at_utc`, `user_id_fk`) directly into UI component props instead of domain entity properties (`createdAt`, `userId`).

## Enterprise Recommendations
Enforce Clean Architecture boundaries with automated lint rules or TypeScript module boundary checks to throw compile-time errors if domain layer files attempt to import external infrastructure dependencies.
