# 14 — GIT COMMIT RULES & PRE-COMMIT AUDIT

## Purpose
This document defines pre-commit quality checks and Conventional Commit standards.

---

## 1. Pre-Commit Mandatory Checks
Before committing code or staging files, the AI Agent MUST verify:

- [x] ✅ **No Duplicated Logic**: Verified zero duplicated formatting helpers or math utilities.
- [x] ✅ **No Duplicated Hooks**: Verified zero duplicate custom hooks.
- [x] ✅ **No Duplicated Styles**: Verified zero duplicate stylesheets.
- [x] ✅ **No Hardcoded Colors**: Verified zero `#FFFFFF` or hex strings in components.
- [x] ✅ **No Inline Styles**: Verified zero `style={{ ... }}` objects.
- [x] ✅ **No Business Logic in UI**: Verified zero `.filter()`, `.reduce()`, `.sort()`, or math in components.
- [x] ✅ **File Length Compliance**: Verified components $\le$ 150 lines, hooks $\le$ 120 lines, UseCases $\le$ 150 lines.
- [x] ✅ **Clean Architecture Preserved**: Verified unidirectional import flow.
- [x] ✅ **Typecheck Pass**: `npm run typecheck` $\rightarrow$ 0 Errors.
- [x] ✅ **Unit Tests Pass**: `npx vitest run` $\rightarrow$ 100% Tests Passed.

Only when all 10 checks pass may the commit be created using Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`).
