# 05 — DEPENDENCY RULES & MODULE BOUNDARIES

## Purpose
This document defines the strict directional flow of dependencies and cross-module interaction rules within the Maanyag architecture to prevent circular dependencies, tight coupling, and architectural degradation.

## Scope
Applies to imports across features, shared modules, core infrastructure, and presentation routing.

## Permitted Dependency Matrix

```
       [ Presentation (app, components) ]
                       |
                       v
        [ Application (hooks, query) ]
                       |
                       v
         [ Domain (usecases, domain) ]
                       ^
                       |
    [ Infrastructure (repositories, drivers) ]
```

| Layer | Can Import From | MUST NEVER Import From |
| :--- | :--- | :--- |
| **Presentation** | Application, Domain, Shared UI, Shared Theme | Infrastructure, Raw Database Drivers |
| **Application** | Domain, Shared Utils, Shared Services | Presentation, Infrastructure Concrete Classes |
| **Domain** | Domain (internal), Shared Types | Application, Presentation, Infrastructure, React/RN |
| **Infrastructure**| Domain, Core Infrastructure, Vendors | Presentation, Application Hooks, React UI |
| **Shared UI** | Shared Theme, Shared Utils | Features (Domain/UseCases/Repositories), App Routes |

## Feature Isolation Rules (Vertical Slice Boundaries)
1. **Feature Encapsulation**:
   - `src/features/expenses/` and `src/features/analytics/` are isolated vertical slices.
   - Feature A must NEVER import internal components, hooks, or private utilities from Feature B (e.g. `import { CategoryChart } from '../../analytics/components/CategoryChart'` inside `expenses/` is FORBIDDEN).
2. **Inter-Feature Communication**:
   - If Feature A needs data provided by Feature B, it MUST communicate either through:
     a) Shared Domain Entities in `src/shared/` or public domain model references.
     b) Core Event Bus (`src/core/events`).
     c) Injecting feature repositories through a unifying UseCase in the requesting feature.

## Allowed
- Shared code in `src/shared/` importing core constants and tokens.
- Feature UseCases accepting generic domain interfaces.
- Presentation screens importing multiple shared UI components.

## Forbidden
- ❌ **Circular Dependencies**: File A importing File B which directly or indirectly imports File A.
- ❌ **Cross-Feature Private Imports**: Importing `src/features/auth/components/AuthModalPrivate` inside `src/features/expenses/`.
- ❌ **UI Invoking Vendor Drivers**: Importing Supabase DB client directly inside a React button handler.

## Best Practices
- Keep module export surfaces explicit using barrel export files (`index.ts`) only at feature boundaries.
- Run dependency graph checks or static type analyzers regularly to catch improper imports.

## Common Mistakes
- Importing an internal hook from `features/dashboard/hooks/useDashboardQuery` into `features/expenses/components/ExpenseList.tsx`.
- Importing React Native `StyleSheet` inside a domain entity file.

## Enterprise Recommendations
Maintain rigid feature boundary discipline. When adding new capabilities, ask whether the code belongs to an existing feature domain or requires establishing a new isolated feature slice under `src/features/`.
