# 05 — Phase 5: Dashboard & Vault Integration

**Phase Status:** PARTIAL — React Query invalidation exists; DashboardSnapshot doesn't reflect new receipts consistently  
**Depends On:** Phase 4 (data must be in SQLite)  
**Blocks:** Phase 6 (sync status display)

---

## Objective

Ensure that after a receipt is confirmed and saved (Phase 4), every downstream UI — Home Dashboard, Vault, Expenses screen, and Analytics — immediately reflects the new data without requiring a manual refresh. Also ensure the `RecentReceiptsList`, `QuickStatsRow`, `HeroSpendingCard`, and `AIInsightsCard` all update correctly.

---

## Scope

| In Scope | Out of Scope |
|---|---|
| React Query cache invalidation after save | Cloud sync |
| `DashboardAggregatorService` reads new receipt | AI insight generation (separate usecase) |
| Vault (`receipts` query) updates immediately | PDF viewer |
| Expenses screen updates immediately | Notification delivery |
| `QuickStatsRow` receipt count reflects new receipt | Analytics deep calculations |
| `HeroSpendingCard` spending total reflects new amount | |
| `RecentReceiptsList` shows new receipt at top | |

---

## Files Allowed To Modify

| File | Change Type |
|---|---|
| `src/features/scanner/hooks/useScanPipelineMutation.ts` | Verify all query keys are invalidated |
| `src/features/dashboard/hooks/useDashboardQuery.ts` | Ensure staleTime is appropriate |
| `src/features/receipts/hooks/useReceiptsQuery.ts` | Ensure sort order is by `createdAt DESC` |

---

## Files NOT Allowed To Modify

| File | Reason |
|---|---|
| `src/features/dashboard/application/services/DashboardAggregatorService.ts` | Already correct — do not change |
| `src/features/dashboard/usecases/*.ts` | Already correct — do not change |
| `src/features/dashboard/domain/entities/DashboardSnapshot.ts` | Stable contract — do not change |
| Any presentation component | Only data layer changes in this phase |
| Any repository file | Data access is already correct |

---

## Existing Components To Reuse

| Component | How Used |
|---|---|
| `useScanPipelineMutation.confirmSaveMutation.onSuccess` | Already invalidates `['receipts']`, `['expenses']`, `['dashboard-metrics']` |
| `useDashboardQuery` | Reads `DashboardSnapshot` — verify `staleTime` is `0` after invalidation |
| `useReceiptsQuery` | Reads receipts for Vault — verify sort order |
| `DashboardAggregatorService.getSnapshot()` | Reads from SQLite repositories — correct after Phase 4 writes |

---

## React Query Key Audit

The following query keys must be invalidated in `confirmSaveMutation.onSuccess`:

| Query Key | Consumer | Why |
|---|---|---|
| `['receipts']` | Vault, RecentReceiptsList | New receipt added |
| `['expenses']` | Expenses screen | New expense added |
| `['dashboard-metrics']` | DashboardSnapshot | Spending totals changed |
| `['dashboard']` | (if used as alias) | Ensure consistency |

**Current `useScanPipelineMutation.ts` already has:**
```typescript
queryClient.invalidateQueries({ queryKey: ['receipts'] });
queryClient.invalidateQueries({ queryKey: ['expenses'] });
queryClient.invalidateQueries({ queryKey: ['dashboard-metrics'] });
```

**Verify:** Confirm that `useDashboardQuery` uses the key `'dashboard-metrics'` (not `'dashboard'`). If different, add the correct key to the invalidation list.

---

## `useDashboardQuery` Configuration Audit

Ensure the hook's `staleTime` is set appropriately:

```typescript
// Recommended:
staleTime: 0,          // Always re-fetch from source after invalidation
gcTime: 5 * 60 * 1000, // Keep in cache for 5 minutes for background refreshes
```

If `staleTime > 0`, the dashboard may show stale data after save even though the query key is invalidated. Set `staleTime: 0` for the dashboard query.

---

## `useReceiptsQuery` Sort Order Audit

Ensure receipts are returned in descending `createdAt` order so the newest receipt appears first in `RecentReceiptsList` and the Vault screen:

```typescript
// In GetRecentReceiptsUseCase or SQLiteReceiptRepository:
ORDER BY created_at DESC LIMIT 10
```

Verify this ORDER BY clause exists. If absent, add it.

---

## Architecture Rules

1. This phase is primarily a **verification and configuration** phase. No new components are created.
2. If a query key mismatch is found, fix it **in the hook or use case** — not in the repository.
3. Do NOT add manual `refetch()` calls anywhere. React Query's invalidation mechanism is the correct approach.
4. Do NOT modify `DashboardSnapshot` shape or `DashboardAggregatorService` logic.
5. If a new query key is identified that needs invalidation, add it to `useScanPipelineMutation` only.

---

## Acceptance Criteria

- [ ] After confirming a receipt, Home Dashboard reflects the new spending total within 1 second.
- [ ] `RecentReceiptsList` shows the new receipt at the top of the list.
- [ ] `QuickStatsRow` receipt count increments by 1.
- [ ] Vault screen shows the new receipt at the top.
- [ ] Expenses screen shows the new expense entry.
- [ ] `useDashboardQuery` has `staleTime: 0`.
- [ ] `useReceiptsQuery` returns receipts sorted by `createdAt DESC`.
- [ ] `npm run typecheck` passes with 0 errors.
- [ ] `npm test` passes (all tests).

---

## Manual Test Plan

1. Open Home Dashboard — note current spending total and receipt count.
2. Scan and confirm a FIBECO receipt (₱1,840.00).
3. Verify (within 1 second, no manual refresh):
   - Home Dashboard spending total increases by ₱1,840.00.
   - `RecentReceiptsList` shows FIBECO at the top.
   - `QuickStatsRow` receipt count increments by 1.
4. Navigate to Vault — verify FIBECO receipt appears at top.
5. Navigate to Expenses — verify new expense appears at top.
6. Navigate back to Dashboard — verify data is still consistent.
7. Force-kill and reopen the app — verify data persists (from SQLite).

---

## Automated Test Requirements

```typescript
// src/features/scanner/hooks/useScanPipelineMutation.test.ts (extend or new)
// Mock: React Query queryClient, ConfirmAndSaveReceiptUseCase
// - Test: onSuccess invalidates ['receipts'], ['expenses'], ['dashboard-metrics']
// - Test: onSuccess clears scanner store (clearScan called)

// src/features/dashboard/hooks/useDashboardQuery.test.ts (if not exists, create)
// - Test: staleTime is 0
// - Test: after invalidation, query re-fetches from DashboardAggregatorService
```

---

## Exit Criteria

Phase 5 is complete when:

1. All query keys are audited and correct.
2. Dashboard, Vault, and Expenses reflect new data within 1 second of save.
3. `useDashboardQuery` uses `staleTime: 0`.
4. `useReceiptsQuery` sorts by `createdAt DESC`.
5. `npm run typecheck` passes with 0 errors.
6. `npm test` passes (all tests).
