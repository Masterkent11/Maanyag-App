# 27 — CODE REVIEW & PRE-COMMIT ARCHITECTURE CHECKLIST

## Purpose
This document defines the mandatory non-negotiable review checklist that every developer and AI Agent must perform prior to staging, committing, or declaring work completed.

## Scope
Applies to all pull requests, code modifications, component refactors, and feature additions across the repository.

## Pre-Commit Mandatory Architecture Review Protocol
Before staging code or marking a task as "DONE", act as the **Principal Software Architect** of the project and evaluate the implementation against this exact checklist. If a single violation exists:
1. DO NOT COMMIT.
2. DO NOT STAGE.
3. DO NOT SAY "DONE".
4. Fix every violation immediately, re-review, and repeat until ZERO violations remain.

---

# Mandatory 10-Point Checklist

### 1. Architecture Layer Boundaries
- [ ] UI components contain ZERO business calculations, array sorting, filtering, or financial aggregations.
- [ ] Domain entities and UseCases contain ZERO imports from `react`, `react-native`, `expo`, or `StyleSheet`.
- [ ] No direct SQLite, Supabase, or AsyncStorage queries are present in presentation components or custom hooks.

### 2. File Size & Complexity Thresholds
- [ ] React Component files do NOT exceed **150 Lines**.
- [ ] Custom Hook files do NOT exceed **100 Lines**.
- [ ] UseCase files do NOT exceed **80 Lines**.
- [ ] Repository files do NOT exceed **150 Lines**.
- [ ] Domain Service files do NOT exceed **150 Lines**.

### 3. State Management & Hooks Discipline
- [ ] No component contains more than **3 `useState` instances**.
- [ ] No component contains more than **1 `useEffect` instance**.
- [ ] Server data is cached exclusively via TanStack React Query (`useQuery`, `useMutation`).
- [ ] Transient client UI state uses Zustand stores under `src/features/<feature>/store/`.

### 4. Design System & Theme Centralization
- [ ] Zero hardcoded hex colors (e.g. `#321E48`, `#FF0000`) in component files; all colors use `useAppTheme()` tokens.
- [ ] Zero hardcoded pixel paddings or margins; all spacing consumes tokens from `src/shared/theme/spacing.ts`.
- [ ] Zero hardcoded typography font sizes; all sizes consume tokens from `src/shared/theme/typography.ts`.

### 5. Layout & Responsive Bounding
- [ ] Charts and visual cards fit inside card bounds without horizontal screen overflow.
- [ ] Chart widths are calculated dynamically using `useWindowDimensions()` minus screen and card paddings.
- [ ] All touch targets satisfy the minimum $44 \times 44$ pixel interactive area.

### 6. Vertical Slice Feature Isolation
- [ ] Code in `src/features/featureA/` does NOT import internal private components or utilities from `src/features/featureB/`.
- [ ] Inter-feature communication uses public domain contracts or core event bus.

### 7. Dependency Inversion
- [ ] UseCases accept repository contracts (`IExpenseRepository`) via constructor injection.
- [ ] No UseCase directly instantiates concrete database classes (`new SQLiteExpenseRepository()`).

### 8. Verification & Type Safety
- [ ] `npm run typecheck` passes with **0 Errors**.
- [ ] `npx vitest run` passes with **100% Tests Passing**.

### 9. Code Quality & Clean Code
- [ ] No `any` types used without strict justification.
- [ ] No console debug logs (`console.log`) left in production files.
- [ ] No commented-out code blocks or unused imports remain.

### 10. Offline-First & Data Resilience
- [ ] Operations save locally to SQLite first before initiating background network sync.
- [ ] Network failures do not crash the UI or erase user input.

---

## Review Score Metric
| Score | Status | Action |
| :--- | :--- | :--- |
| **10/10 PASS** | ✅ APPROVED | Staging and committing permitted |
| **< 10 PASS** | ❌ REJECTED | Mandatory refactoring required before commit |

## Best Practices
- Run this review systematically against every changed file in `git status`.
- Self-reject code modifications early if architectural drift is detected during development.
