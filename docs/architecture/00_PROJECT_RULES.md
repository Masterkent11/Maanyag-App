# 00 — PROJECT RULES & ARCHITECTURE BIBLE

## Core Philosophy & Governance
This document is the **absolute non-negotiable constitution** for human developers and AI Agents in the Maanyag repository. It enforces enterprise governance to prevent architectural drift, code degradation, and uncontrolled file mutations.

---

## 1. Approved Architecture Paradigms
Every feature and component MUST strictly comply with:
- **Clean Architecture**: Unidirectional inward dependencies toward pure domain abstractions.
- **Vertical Slice Architecture**: Strict feature isolation preventing cross-feature private imports.
- **Domain-Driven Design (DDD)**: Pure domain entities encapsulating business rules without framework imports.
- **Repository Pattern**: Abstracting data access (SQLite, Supabase, Storage) behind contracts.
- **SOLID Principles**: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.
- **Composition over Inheritance**: React functional composition with explicit component interfaces.

**STRICTLY FORBIDDEN**:
- ❌ **No MVC Pattern**: Controllers and monolith models are prohibited.
- ❌ **No God Components or Hooks**: Mega-files performing multiple responsibilities are banned.

---

## 2. THE 25 NON-NEGOTIABLE "NEVERS"

1. ❌ **NEVER** put calculations inside UI components (sums, averages, aggregations, percentages).
2. ❌ **NEVER** put filtering inside UI components (`array.filter()`).
3. ❌ **NEVER** put sorting inside UI components (`array.sort()`).
4. ❌ **NEVER** call repositories directly from UI components.
5. ❌ **NEVER** mutate domain objects directly (always return new immutable copies).
6. ❌ **NEVER** use inline hex colors (e.g. `#FFFFFF`, `#321E48`); ALWAYS use `useAppTheme()` tokens.
7. ❌ **NEVER** create arbitrary new root folders outside approved folder layout.
8. ❌ **NEVER** rename files or folders without an approved architectural plan.
9. ❌ **NEVER** duplicate hooks, utilities, formatting helpers, or components.
10. ❌ **NEVER** create helper functions outside approved feature `utils/` or `services/` folders.
11. ❌ **NEVER** use random untyped utility scripts outside the architecture.
12. ❌ **NEVER** use anonymous inline render functions inside JSX loops.
13. ❌ **NEVER** use the `any` TypeScript type without written architectural exception justification.
14. ❌ **NEVER** use magic numbers (e.g. `17`, `42`); use centralized theme spacing/typography tokens or named constants.
15. ❌ **NEVER** leave `console.log` debug statements in production files.
16. ❌ **NEVER** use hardcoded user-facing strings; use label constants (`src/shared/constants/labels.ts`).
17. ❌ **NEVER** use raw inline style objects (`style={{ margin: 18, color: 'red' }}`).
18. ❌ **NEVER** bypass `ThemeProvider` or theme context tokens.
19. ❌ **NEVER** bypass the Design System (`src/shared/ui/` primitives).
20. ❌ **NEVER** bypass structured Query Keys (`src/shared/query/`).
21. ❌ **NEVER** bypass UseCases to query database engines directly from hooks or UI.
22. ❌ **NEVER** write a component exceeding **150 Lines**.
23. ❌ **NEVER** write a custom hook exceeding **120 Lines**.
24. ❌ **NEVER** write a UseCase exceeding **150 Lines**.
25. ❌ **NEVER** declare a task "DONE" without running `npm run typecheck` and `npx vitest run`.
