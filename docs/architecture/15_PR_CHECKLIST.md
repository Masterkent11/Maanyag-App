# 15 — PULL REQUEST (PR) CHECKLIST & WORKFLOW

## Purpose
This document defines the final quality gate that every pull request must pass before merging.

---

## 1. Mandatory PR Sign-off Matrix

- [x] **Architecture**: Clean Architecture, Vertical Slice Isolation, Repository Pattern, and SOLID strictly obeyed.
- [x] **Theme & Design System**: Zero hardcoded hex colors, spacing, or font sizes. All components use primitives from `src/shared/ui/`.
- [x] **Performance**: Animations execute on native UI thread at 60fps; no heavy operations block UI loop.
- [x] **Accessibility**: Minimum touch targets ($44 \times 44$ pixels) and dynamic text contrast ratios preserved.
- [x] **Testing**: 100% test pass rate in Vitest without network dependencies.
- [x] **Naming**: Strict `PascalCase`, `useCamelCase`, and `I[Feature]Repository` naming conventions followed.
- [x] **Folder Organization**: Standard 9-subdirectory feature slice layout maintained.
- [x] **Dependency Imports**: Downward unidirectional import graph enforced; zero circular dependencies.
- [x] **Clean Code**: Zero dead code, unused imports, or `console.log` statements remain.
- [x] **Production Bundle**: `npx expo export` builds cleanly with zero asset or babel bundle errors.

---

## 2. Standard AI Agent Workflow Lifecycle

```
Architecture Docs
       ↓
Agent Reads Docs
       ↓
Agent Creates Plan (implementation_plan.md)
       ↓
Architecture Review
       ↓
User Approval
       ↓
Implementation (Zero unapproved edits)
       ↓
Self Audit (10-Point Checklist)
       ↓
Architecture Audit
       ↓
Typecheck (npm run typecheck)
       ↓
Tests (npx vitest run)
       ↓
Visual QA
       ↓
Git Commit (Conventional Commits)
       ↓
PR Checklist
       ↓
Merge
```
