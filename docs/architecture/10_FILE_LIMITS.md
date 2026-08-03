# 10 — FILE SIZE LIMITS & DECOMPOSITION RULES

## Purpose
This document defines absolute file size boundaries for every file type in the Maanyag repository. Any file exceeding these thresholds MUST be immediately decomposed.

---

## 1. Strict File Threshold Matrix

| Entity Type | Maximum Line Threshold | Action Required When Exceeded |
| :--- | :---: | :--- |
| **React Component File** | **150 Lines** | Split into focused sub-components in `components/` |
| **Custom Hook File** | **120 Lines** | Split into separate query/mutation or UI hooks |
| **UseCase Class File** | **150 Lines** | Extract domain algorithms to Domain Services |
| **Repository File** | **200 Lines** | Extract data row mappers to `mappers/` |
| **Domain Service File** | **200 Lines** | Extract sub-calculators into dedicated helper modules |
| **Stylesheet File** | **120 Lines** | Split into modular sub-component styles |

---

## 2. Decomposition Rule
If an AI Agent or developer adds code that causes a file to cross its maximum line limit, they MUST halt implementation, refactor the file into smaller modules, and verify compilation before proceeding.
