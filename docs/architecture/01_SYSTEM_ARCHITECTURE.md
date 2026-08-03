# 01 — SYSTEM ARCHITECTURE & HIGH-LEVEL DESIGN

## Purpose
This document details the high-level system architecture of Maanyag, defining how system layers, offline-first storage engines, background sync queues, and cloud backend integrations interact seamlessly.

## Scope
Applies to the entire client application, including local SQLite database schemas, Supabase Cloud Auth/DB, Cloudinary media storage, Google Gemini / ML Kit AI OCR capabilities, and Expo/React Native presentation shell.

## High-Level Architectural Diagram
```
+-------------------------------------------------------------------------+
|                          PRESENTATION LAYER                             |
|    Expo Router Screens (src/app) | React Native UI Components           |
+------------------------------------+------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------+
|                          APPLICATION LAYER                              |
|    React Query / Hooks | UseCases (execute()) | UI State Stores (Zustand)|
+------------------------------------+------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------+
|                            DOMAIN LAYER                                 |
|    Entities & DTOs | Domain Services | Repository Interfaces (Contracts)|
+------------------------------------+------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------+
|                        INFRASTRUCTURE LAYER                             |
|  SQLite Database (Local) | Offline Sync Queue | Supabase Client (Cloud)  |
|  Cloudinary Storage      | ML Kit / Gemini   | Network Status Monitor   |
+-------------------------------------------------------------------------+
```

## System Components & Topology
1. **Presentation Layer (`src/app`, `src/features/*/components`)**:
   - Renders state provided by Application layer hooks.
   - Contains zero domain rules or raw database queries.
2. **Application Layer (`src/features/*/usecases`, `src/features/*/hooks`)**:
   - Coordinates business workflows through UseCases.
   - Manages UI query caching and optimistic updates via TanStack React Query.
3. **Domain Layer (`src/features/*/domain`, `src/features/*/services`)**:
   - Contains core business logic, domain models, validation schemas, and calculation engines.
   - Pure TypeScript with zero framework dependencies (No React, No React Native, No SQLite).
4. **Infrastructure Layer (`src/infrastructure`, `src/features/*/repositories`)**:
   - Implements domain repository interfaces (`IExpenseRepository`, `IReceiptRepository`).
   - Manages local persistence (SQLite via Expo SQLite), remote synchronization (Supabase DB), file storage (Cloudinary), and machine vision (Google Gemini / ML Kit).

## Data Flow Principles
- **Read Path**: UI $\rightarrow$ Custom Query Hook $\rightarrow$ UseCase $\rightarrow$ Repository Interface $\rightarrow$ Local SQLite Storage (Immediate UI render from local cache).
- **Write Path**: UI $\rightarrow$ Custom Mutation Hook $\rightarrow$ UseCase $\rightarrow$ Local SQLite Storage (Optimistic Update) $\rightarrow$ Sync Queue Event $\rightarrow$ Remote Supabase Cloud (Async Sync).

## Allowed
- Reading data locally from SQLite first before requesting background network sync (Offline-First).
- Utilizing background sync queues to queue mutations when offline.
- Executing pure domain calculations inside domain services.

## Forbidden
- ❌ Direct communication from UI components to Supabase DB or SQLite without going through a UseCase and Repository.
- ❌ Coupling domain entities to network response formats or database table row schemas.
- ❌ Blocking the main JS UI thread with heavy image processing or analytics calculations.

## Code Examples

### Correct Architecture Flow
```typescript
// 1. Domain Interface Contract (src/features/expenses/repositories/IExpenseRepository.ts)
export interface IExpenseRepository {
  getAll(userId: string): Promise<Expense[]>;
  save(expense: Expense): Promise<void>;
}

// 2. UseCase (src/features/expenses/usecases/GetExpensesUseCase.ts)
export class GetExpensesUseCase {
  constructor(private expenseRepo: IExpenseRepository) {}
  async execute(userId: string): Promise<Expense[]> {
    return this.expenseRepo.getAll(userId);
  }
}

// 3. Application Hook (src/features/expenses/hooks/useExpensesQuery.ts)
export function useExpensesQuery() {
  const { user } = useAuth();
  const repo = useExpenseRepository();
  return useQuery({
    queryKey: ['expenses', user?.id],
    queryFn: () => new GetExpensesUseCase(repo).execute(user!.id),
    enabled: !!user?.id,
  });
}
```

## Best Practices
- Keep the local SQLite database as the single source of truth for the UI layer.
- Handle network connection degradation gracefully using optimistic UI updates and background synchronization.

## Common Mistakes
- Initializing Supabase client calls directly inside component `useEffect` callbacks.
- Transforming database snake_case fields inside React rendering functions.

## Enterprise Recommendations
Implement strict boundary mappers between database schemas (`SQLite/Supabase row DTOs`) and domain entities (`Expense`, `Receipt`) to ensure underlying database schema refactors do not break domain and presentation layers.
