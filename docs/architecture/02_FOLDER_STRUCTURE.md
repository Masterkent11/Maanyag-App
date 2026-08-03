# 02 — FOLDER STRUCTURE & CONVENTIONS

## Purpose
This document defines the official directory structure, naming conventions, and file placement rules for the Maanyag repository. Strict compliance is mandatory to maintain Vertical Slice Architecture and Feature Isolation.

## Scope
Applies to all source code under `src/`, root configuration files, asset directories, and test suites.

## Root Directory Overview
```
Maanyag-App/
├── .agents/                    # Agent capability manifests & skills
├── assets/                     # Static app branding, fonts, & images
├── docs/                       # Project documentation & governance
│   └── architecture/           # Enterprise Architecture Single Source of Truth
├── src/                        # Main Application Source Code
│   ├── app/                    # Expo Router file-based routing & tabs navigation
│   ├── core/                   # Core system services (Config, Logger, Events, Sync)
│   ├── features/               # Vertical Slice Features
│   │   ├── analytics/          # Financial trends & visual breakdown slice
│   │   ├── auth/               # User authentication & session management slice
│   │   ├── budgets/            # Budget limit tracking & alert slice
│   │   ├── dashboard/          # Aggregated overview & bulletins slice
│   │   ├── expenses/           # Core expense management slice
│   │   ├── receipts/           # Vaulted digital receipt store slice
│   │   ├── reminders/          # Utility bill reminders & alerts slice
│   │   ├── scanner/            # Camera viewport & OCR capture slice
│   │   └── settings/           # User preference configuration slice
│   ├── infrastructure/         # External drivers (Database, Supabase, Storage, Vision)
│   ├── modules/                # Enterprise functional module packages
│   ├── shared/                 # Reusable cross-feature UI system & design tokens
│   │   ├── constants/          # Application-wide static strings & labels
│   │   ├── providers/          # System-wide React Context providers
│   │   ├── query/              # TanStack Query client & cache configuration
│   │   ├── services/           # Shared technical utilities
│   │   ├── theme/              # Centralized Design Tokens (colors, spacing, radius, etc.)
│   │   ├── ui/                 # Design System Primitives (Button, Card, Input, etc.)
│   │   └── utils/              # Pure utility functions (formatting, date helpers)
│   └── types/                  # Global TypeScript type declarations
└── vitest.config.ts            # Unit testing runner configuration
```

## Standard Feature Directory Layout
Every feature under `src/features/<feature-name>/` MUST strictly follow this exact sub-directory structure:

```
src/features/<feature-name>/
├── components/                 # Feature-specific presentation UI components
├── domain/                     # Pure domain entities, value objects, & DTOs
├── hooks/                      # Custom React Query / Application orchestration hooks
├── mappers/                    # Data mappers (Database/API row -> Domain Entity)
├── repositories/               # Repository interfaces & concrete storage implementations
├── services/                   # Feature-specific domain calculation engines & services
├── store/                      # Feature UI state management (Zustand stores)
├── styles/                     # Feature-specific theme-driven stylesheets
├── usecases/                   # Isolated UseCase classes implementing business logic
└── utils/                      # Feature-specific pure calculation utilities
```

## Naming Conventions

### File & Directory Names
- **React Components**: `PascalCase.tsx` (e.g., `ExpenseCard.tsx`, `HeroSpendingCard.tsx`).
- **Domain Models / UseCases / Classes**: `PascalCase.ts` (e.g., `GetExpensesUseCase.ts`, `Expense.ts`).
- **Interfaces**: `IPascalCase.ts` or `PascalCase.ts` (e.g., `IExpenseRepository.ts`).
- **Hooks**: `camelCase.ts` starting with `use` (e.g., `useExpensesQuery.ts`, `useAuth.ts`).
- **Styles / Mappers / Utils**: `camelCase.ts` (e.g., `analytics.styles.ts`, `expense.mapper.ts`).
- **Test Files**: `[FileName].test.ts` or `[FileName].test.tsx` colocated beside target file.

## Allowed
- Adding new feature slices under `src/features/` following the standard 9-folder sub-structure.
- Creating shared primitives under `src/shared/ui/` if reusable across 3+ features.

## Forbidden
- ❌ Creating arbitrary top-level directories in `src/` outside the approved architecture.
- ❌ Renaming standard feature folders (e.g., renaming `domain` to `models` or `types`).
- ❌ Nesting deep component trees inside `src/app/`. The `src/app/` directory MUST contain only thin route wrappers importing feature components.

## Best Practices
- Keep Expo Router screen files in `src/app/` lightweight (max 30 lines), serving solely as route containers.
- Colocate unit tests directly with the module or service they verify.

## Common Mistakes
- Putting domain calculations inside `src/shared/utils/` instead of feature domain services.
- Mixing presentation components directly into `src/app/(tabs)/` route files.

## Enterprise Recommendations
Strictly enforce feature isolation. A file in `src/features/expenses/` should never import internal components from `src/features/analytics/components/`. Inter-feature dependencies must strictly occur through public shared primitives or domain event interfaces.
