# 30 — DEFINITION OF DONE & QUALITY GATE

## Purpose
This document establishes the official Definition of Done (DoD) for the Maanyag application. No task, feature implementation, refactoring, or bug fix is considered complete until it satisfies 100% of the requirements set forth in this document.

## Scope
Applies universally to all pull requests, code modifications, feature tickets, and AI Agent executions.

---

# THE DEFINITION OF DONE (DoD)

A task is considered **DONE** if and ONLY IF every condition below is satisfied:

## 1. Architectural Integrity
- [x] **Clean Architecture Enforced**: Dependencies point strictly inward. Domain models and UseCases contain zero UI or database imports.
- [x] **Vertical Slice Isolation**: Feature code is contained within its `src/features/<feature>/` slice. Zero cross-feature private imports exist.
- [x] **Repository Pattern Preserved**: UI and application hooks interact with data exclusively through repository interfaces (`I[Feature]Repository`).
- [x] **Dependency Inversion Implemented**: UseCases receive repository contracts via constructor injection.

## 2. Component & Hook Code Metrics
- [x] **Component Size**: All React Component files are **$\le$ 150 Lines**.
- [x] **Hook Size**: All Custom Hook files are **$\le$ 100 Lines**.
- [x] **UseCase Size**: All UseCase files are **$\le$ 80 Lines**.
- [x] **Repository & Service Size**: All Repository and Service files are **$\le$ 150 Lines**.
- [x] **useState Limit**: Components contain **$\le$ 3 `useState` instances**.
- [x] **useEffect Limit**: Components contain **$\le$ 1 `useEffect` instance**.

## 3. Design System & Theme Compliance
- [x] **Zero Hardcoded Colors**: Colors consume dynamic tokens via `useAppTheme()` or `colors.ts`. No raw hex strings (`#321E48`).
- [x] **Zero Hardcoded Spacing**: Margins and paddings consume `spacing.ts` scale tokens.
- [x] **Zero Hardcoded Typography**: Font sizes consume `typography.ts` scale tokens.
- [x] **Dark Mode Verification**: Visual layouts render clearly in both Light and Dark themes.

## 4. Verification & Testing
- [x] **TypeScript Compilation**: `npm run typecheck` passes with **0 Errors**.
- [x] **Unit Testing**: `npx vitest run` passes with **100% Tests Passing**.
- [x] **Zero Regressions**: No existing functionality or pre-existing unit tests are broken.

## 5. Offline-First Resilience
- [x] **Local Storage Priority**: Mutations write locally to SQLite before triggering background sync.
- [x] **Error Handling**: Exceptions are caught, logged via `Logger`, and presented cleanly to the user without raw stack traces.

## 6. Code Hygiene
- [x] **No Unused Code**: Zero dead code, unused imports, or leftover `console.log` debug statements remain.
- [x] **No `any` Types**: TypeScript strict typing is maintained across all modified files.

---

## Sign-off Protocol
Before communicating completion to the user or team, the developer or AI Agent MUST execute:

```bash
npm run typecheck
npx vitest run
git status
```

Only when all checks return 100% clean results may the task be declared **DONE**.
