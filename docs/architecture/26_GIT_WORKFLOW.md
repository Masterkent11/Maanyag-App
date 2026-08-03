# 26 — GIT WORKFLOW & BRANCHING STRATEGY

## Purpose
This document defines branch naming conventions, commit message formatting, PR standards, and release management rules for the Maanyag repository.

## Scope
Applies to all Git commits, feature branches, pull requests, and AI Agent execution workflows.

## Branching Conventions
All work MUST occur in dedicated topic branches created from `main`.

### Approved Branch Prefix Formats
- `feature/<slice>/<short-description>` (e.g. `feature/analytics/wagmi-modernization`)
- `fix/<slice>/<short-description>` (e.g. `fix/expenses/overflow-layout-fix`)
- `refactor/<slice>/<short-description>` (e.g. `refactor/shared-ui/tamagui-migration`)
- `docs/<short-description>` (e.g. `docs/architecture/enterprise-governance`)

## Commit Message Standard (Conventional Commits)
Every commit message MUST strictly adhere to the Conventional Commits specification:

`type(scope): succinct imperatively-worded summary`

### Approved Commit Types
- `feat`: A new feature capability.
- `fix`: A bug fix.
- `refactor`: A code change that neither fixes a bug nor adds a feature.
- `style`: Changes that do not affect the meaning of code (formatting, white-space).
- `docs`: Documentation changes only.
- `test`: Adding missing unit tests or correcting existing tests.
- `chore`: Maintenance tasks, dependencies updates, or build configuration.

### Examples
- `feat(analytics): add wagmi spending trend line chart and timeframe pills`
- `fix(expenses): correct sqlite currency row mapping null handling`
- `refactor(shared-ui): extract button primitive theme tokens`
- `docs(architecture): create enterprise architecture single source of truth`

## Mandatory Pre-Commit Requirements
Before creating any commit or staging files, developers and AI Agents MUST run:
1. `npm run typecheck` $\rightarrow$ MUST pass with **0 Errors**.
2. `npx vitest run` $\rightarrow$ MUST pass with **100% Tests Passing**.
3. `git status` $\rightarrow$ Inspect for untracked temporary files or accidental leftover console logs.

## Allowed
- Creating focused, granular commits logically grouping atomic changes.
- Pushing feature branches to remote origin for architecture review.

## Forbidden
- ❌ **No Direct Commits to Main**: Committing directly to `main` without pull request approval is STRICTLY FORBIDDEN.
- ❌ **No Dirty Commits**: Committing code with broken TypeScript compilation errors or failing unit tests.
- ❌ **No Giant Unorganized Commits**: Bundling unrelated changes across 5 features into a single generic commit message like `"update code"`.

## Best Practices
- Keep commits small, atomic, and self-contained.
- Rebase onto `main` frequently to resolve merge conflicts early.

## Common Mistakes
- Committing temporary debug files or local `.env` credentials into source control.
- Writing non-descriptive commit messages like `"wip"` or `"fix stuff"`.

## Enterprise Recommendations
Enforce pre-commit hooks via Husky or lint-staged to run `typecheck` and `test` automatically before any commit is finalized.
