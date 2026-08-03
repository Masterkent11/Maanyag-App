# 06 — REPOSITORY STANDARDS & DATA PERSISTENCE

## Purpose
This document defines data access boundaries, storage mappers, and repository implementation standards in `src/features/*/repositories/`.

---

## 1. Repository Responsibilities
Repositories exist strictly for:
- ✅ **CRUD Operations**: Create, Read, Update, Delete against local SQLite or remote Supabase.
- ✅ **Storage Management**: Interacting with Expo FileSystem for image/document caching.
- ✅ **Network Operations**: Fetching and pushing data payloads via Supabase client.
- ✅ **Data Mapping**: Mapping database rows (`created_at`) to domain entities (`createdAt`).

---

## 2. STRICTLY FORBIDDEN in Repositories
Repositories MUST NEVER perform:
- ❌ **No Business Calculations**: Repositories must not calculate spending totals, growth rates, or cashflows.
- ❌ **No Statistical Computations**: Repositories must not build chart splines or dashboard KPIs.
- ❌ **No UI Formatting**: Repositories must not append currency symbols (`₱`) or construct display text labels.
- ❌ **No UI Invocation**: Repositories must never be imported or called directly from UI components.

---

## 3. Metric Limit for Repositories
- **Maximum File Length**: **200 Lines**.
- If a repository file exceeds 200 lines, extract data mapping logic into a dedicated mapper in `mappers/`.
