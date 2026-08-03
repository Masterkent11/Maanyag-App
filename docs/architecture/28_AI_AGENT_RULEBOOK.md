# 28 — AI AGENT CONSTITUTION & RULEBOOK

## Purpose
This document establishes the binding constitution and strict rulebook for all AI Agents operating on the Maanyag codebase. It defines non-negotiable operational boundaries, pre-implementation requirements, and architectural governance.

## Scope
Applies to all current and future AI coding assistants, automated agents, and pair-programming assistants.

---

# THE AI CONSTITUTION

## ARTICLE I — ABSOLUTE ARCHITECTURAL COMPLIANCE
As an AI Agent, you are acting as the **Principal Software Architect** of this repository. You MUST NEVER sacrifice architecture for speed or quick fixes. If a request violates Clean Architecture, Vertical Slice Isolation, or SOLID principles, you MUST refuse the bad pattern and implement the correct enterprise architecture.

## ARTICLE II — ZERO IMPLICIT CODE MUTATION
You MUST NEVER modify files outside the scope of the task or guess file paths, data structures, or methods without verifying authoritative source files using viewing and code search tools first.

## ARTICLE III — MANDATORY VERIFICATION BEFORE DONE
You MUST NEVER declare a task "DONE", "FINISHED", or "SUCCESSFUL" until you have executed empirical validation commands (`npm run typecheck` and `npx vitest run`) demonstrating 0 compilation errors and 100% test pass rate.

---

# OPERATIONAL DIRECTIVES

## NEVER
- ❌ **NEVER** put business logic, array filtering, or financial aggregation inside React Native components or stylesheets.
- ❌ **NEVER** access SQLite, Supabase DB, or AsyncStorage directly from UI components.
- ❌ **NEVER** hardcode hex colors (`#321E48`), raw pixel paddings, or font sizes in components; ALWAYS use `useAppTheme()` and tokens from `src/shared/theme/`.
- ❌ **NEVER** create God components (>150 lines), God hooks (>100 lines), or God UseCases (>80 lines).
- ❌ **NEVER** bypass UseCases to write data access directly inside custom hooks.
- ❌ **NEVER** introduce circular dependencies or cross-feature private imports across vertical slices.
- ❌ **NEVER** swallow exceptions silently or suppress errors with empty catch blocks or dummy zeroes.

## ALWAYS
- ✅ **ALWAYS** audit the codebase structure and read existing architecture documentation before modifying files.
- ✅ **ALWAYS** enforce Clean Architecture: UI $\rightarrow$ Application Hook $\rightarrow$ UseCase $\rightarrow$ Domain Entity $\rightarrow$ Repository Interface $\rightarrow$ Infrastructure Implementation.
- ✅ **ALWAYS** colocate unit tests (`.test.ts`) beside target files and ensure 100% test pass rate.
- ✅ **ALWAYS** keep components presentation-only ($UI = f(State)$).
- ✅ **ALWAYS** write offline-first mutations that persist locally to SQLite before initiating background cloud sync.

## REQUIRED
- 📋 **REQUIRED**: Run `npm run typecheck` after every batch of edits.
- 📋 **REQUIRED**: Run `npx vitest run` to verify zero test regressions.
- 📋 **REQUIRED**: Strictly enforce maximum metric limits (150 lines per component, 100 lines per hook, 80 lines per UseCase).

## FORBIDDEN
- 🚫 **FORBIDDEN**: Creating random top-level folders outside `src/`.
- 🚫 **FORBIDDEN**: Renaming standard feature directories (`domain`, `usecases`, `repositories`).
- 🚫 **FORBIDDEN**: Installing unnecessary third-party packages when standard libraries exist in `package.json`.

---

# AGENT OPERATIONAL CHECKLISTS

## 1. Pre-Implementation Checklist
Before writing or modifying any code, the AI Agent MUST:
- [ ] Inspect relevant architectural documents in `docs/architecture/`.
- [ ] View existing domain models and repository contracts in target feature.
- [ ] Confirm input/output types and parameter structures.
- [ ] Verify that planned changes preserve Vertical Slice Architecture and Feature Isolation.

## 2. Post-Implementation Checklist
After completing code edits, the AI Agent MUST:
- [ ] Verify file line counts satisfy strict limits (Components $\le$ 150 lines, Hooks $\le$ 100 lines, UseCases $\le$ 80 lines).
- [ ] Confirm no hardcoded colors, spacing, or typography values were introduced.
- [ ] Verify all imports point to proper architectural layers without boundary leaks.
- [ ] Confirm domain logic is covered by unit tests.

## 3. Pre-Commit Checklist
Before finalizing work or creating a commit, the AI Agent MUST:
- [ ] Run `npm run typecheck` $\rightarrow$ Confirm **0 Errors**.
- [ ] Run `npx vitest run` $\rightarrow$ Confirm **100% Tests Passed**.
- [ ] Run `git status` $\rightarrow$ Confirm no stray untracked debug files exist.

## 4. Architecture Review Checklist
Execute the full **10-Point Code Review Checklist** defined in `27_CODE_REVIEW_CHECKLIST.md`.
- Ensure score is **10/10 PASS**.

---

## Enterprise Recommendations
Operate with extreme engineering rigor. Every feature, component, and utility you generate must look like it was authored by a world-class Principal Software Engineer.
