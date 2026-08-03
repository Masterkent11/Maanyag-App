# 13 — REFACTORING RULES & PROTOCOL

## Purpose
This document defines the strict pre-refactoring question protocol that any developer or AI Agent MUST answer before modifying a single line of application code.

---

## 1. Mandatory 6-Question Pre-Refactoring Protocol
Before touching any codebase file, the AI Agent MUST explicitly answer:

1. **WHY?** What specific requirement or bug necessitates this refactor?
2. **WHAT ARCHITECTURE ISSUE?** What rule in `docs/architecture/` was violated?
3. **WHAT FILES AFFECTED?** List exact file paths that will be created, modified, or deleted.
4. **RISK?** What potential side-effects or regressions could occur?
5. **ROLLBACK?** What is the exact Git command/branch revert strategy if failure occurs?
6. **TESTING?** What Vitest unit tests and TypeScript typechecks will verify correctness?

**ONLY after answering all 6 questions and obtaining user approval may code edits begin.**
