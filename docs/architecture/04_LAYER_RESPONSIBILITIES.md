# 04 — LAYER RESPONSIBILITIES & BOUNDARIES

## Purpose
This document explicitly specifies the strict responsibilities, allowed constructs, and boundary restrictions for each architectural layer in Maanyag.

## Scope
Applies to Domain, UseCase, Repository, Service, Application Hook, and Presentation layers across all features.

## Layer-by-Layer Matrix

### 1. Presentation Layer (`src/app/`, `src/features/*/components/`, `src/shared/ui/`)
- **Primary Responsibility**: Render UI components, handle user touch events, and display state.
- **Allowed**:
  - React Native primitives (`View`, `Text`, `TouchableOpacity`, `ScrollView`).
  - Shared UI system primitives from `src/shared/ui/`.
  - Consuming application state hooks (`useExpensesQuery`, `useAuth`).
  - Triggering callbacks passed as props.
- **Forbidden**:
  - ❌ Performing math, date, or currency computations.
  - ❌ Filtering, sorting, or aggregating domain data arrays.
  - ❌ Interacting directly with SQLite database, Supabase SDK, or AsyncStorage.
  - ❌ Defining state mutations outside custom hooks.

### 2. Application Layer (`src/features/*/hooks/`, `src/features/*/store/`)
- **Primary Responsibility**: Orchestrate UseCase execution, manage UI query caching, and hold transient layout/filter state.
- **Allowed**:
  - TanStack React Query (`useQuery`, `useMutation`).
  - Zustand stores for client-side transient UI states (e.g. active modal visibility, search queries).
  - Invoking UseCase instances (`new GetAnalyticsSummaryUseCase(repo).execute(...)`).
- **Forbidden**:
  - ❌ Defining raw SQL queries or HTTP endpoints inside hooks.
  - ❌ Writing domain entity business rules or validation constraints directly inside hooks.

### 3. Domain Layer (`src/features/*/domain/`, `src/features/*/services/`, `src/features/*/usecases/`)
- **Primary Responsibility**: Encapsulate pure business rules, calculation algorithms, validation invariants, and workflow logic.
- **Allowed**:
  - Pure TypeScript interfaces, classes, types, and functions.
  - Pure domain services (`AnalyticsCalculator.ts`).
  - Pure UseCases with a single public `execute()` method.
- **Forbidden**:
  - ❌ React or React Native dependencies (`import React`, `import { View }`).
  - ❌ Stylesheet rules or theme tokens.
  - ❌ Database SDK imports.

### 4. Infrastructure Layer (`src/infrastructure/`, `src/features/*/repositories/`)
- **Primary Responsibility**: Handle low-level system I/O, database access, network HTTP requests, file system storage, and third-party vendor SDKs.
- **Allowed**:
  - Expo SQLite queries (`db.getAllAsync(...)`).
  - Supabase client queries (`supabase.from('expenses').select(...)`).
  - Cloudinary HTTP upload APIs.
  - ML Kit text recognition vision APIs.
  - Data mappers converting database rows to Domain entities.
- **Forbidden**:
  - ❌ Computing UI display logic or analytics summaries inside repository query strings.
  - ❌ Exposing database-specific errors or row structures directly to the UI layer.

## Best Practices
- Every layer must treat data received from an outer layer as unvalidated until mapped or passed through domain validation schemas (`Zod`).
- Ensure 100% decoupling between UI state models and database table representations.

## Common Mistakes
- Writing an aggregate query in SQLite repository that formats currency strings with `₱` symbol. (Formatting belongs to UI primitives like `CurrencyText.tsx`).
- Filtering array elements inside a component render loop using `expenses.filter(...)`. (Filtering logic belongs to Domain Services or UseCases).

## Enterprise Recommendations
Strictly enforce layer boundaries during code reviews. If a PR introduces `import { View } from 'react-native'` inside a UseCase or Domain Service, it MUST be immediately rejected.
