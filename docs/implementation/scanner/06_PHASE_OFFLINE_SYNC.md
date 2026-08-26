# 06 — Phase 6: Offline Sync Queue

**Phase Status:** PARTIAL — `SyncQueue` and `SyncWorker` exist; scanner doesn't show sync status  
**Depends On:** Phase 4 (sync queue is populated by ConfirmAndSaveReceiptUseCase)  
**Blocks:** Phase 7 (cloud upload requires an active sync worker)

---

## Objective

Implement the offline sync experience: display per-receipt sync status in the Vault and Dashboard, implement retry logic with exponential backoff, and handle conflict resolution for receipts edited locally while offline.

---

## Scope

| In Scope | Out of Scope |
|---|---|
| Sync status badge on receipt cards (`PENDING`, `SYNCING`, `SYNCED`, `FAILED`) | Cloud upload implementation (Phase 7) |
| `SyncStatusIndicator` component (shared/ui) | Supabase schema changes |
| Network connectivity detection hook | PDF cloud upload |
| Retry strategy with exponential backoff | AI insight triggering |
| Conflict resolution policy definition | Multi-device sync |
| `SyncWorker` retry count check (max 5) | |

---

## Files Allowed To Modify

| File | Change Type |
|---|---|
| `src/core/sync/SyncWorker.ts` | Add exponential backoff, error categorization |
| `src/features/receipts/components/ReceiptCard.tsx` | Add sync status badge |
| `src/shared/ui/` | Add `SyncStatusBadge.tsx` component |

---

## Files NOT Allowed To Modify

| File | Reason |
|---|---|
| `src/core/sync/SyncQueue.ts` | Core infrastructure — do not change schema |
| `src/features/receipts/repositories/SQLiteReceiptRepository.ts` | Already has `syncStatus` field |
| Any use case file | Not in scope |
| Any dashboard component | Not in scope |

---

## Existing Components To Reuse

| Component | How Used |
|---|---|
| `SyncQueue.getNextBatch()` | Already used by SyncWorker |
| `SyncQueue.markStatus()` | Update item to SYNCING / FAILED / ARCHIVED |
| `SyncQueue.remove()` | Remove on successful sync |
| `Receipt.syncStatus` domain field | Already exists: `'PENDING' | 'QUEUED' | 'SYNCED' | 'FAILED'` |

---

## New Components Required

### `SyncStatusBadge.tsx`

```typescript
// src/shared/ui/SyncStatusBadge.tsx
type SyncStatusBadgeProps = {
  status: 'PENDING' | 'QUEUED' | 'SYNCING' | 'SYNCED' | 'FAILED';
};

// Visual:
// PENDING  → 🕐 Gray dot  "Pending"
// QUEUED   → 🔄 Blue dot  "In queue"
// SYNCING  → ⟳ Blue spin "Syncing..."
// SYNCED   → ✓ Green dot "Synced"
// FAILED   → ✗ Red dot   "Sync failed" (tap → retry)
```

### `useNetworkStatus.ts`

```typescript
// src/core/hooks/useNetworkStatus.ts
// Uses: @react-native-community/netinfo (check if already installed)
// Alternative: expo-network (already in Expo SDK)
// Returns: { isOnline: boolean, connectionType: 'wifi' | 'cellular' | 'none' }
// Triggers: SyncWorker.run() when transitioning from offline → online
```

### `useSyncStatus.ts`

```typescript
// src/features/receipts/hooks/useSyncStatus.ts
// Returns: { syncStatus: SyncItem['status'] | null }
// Takes: receiptId
// Reads: sync_queue table for matching entityId
// Refreshes: every 3 seconds while status is QUEUED or SYNCING
```

---

## Exponential Backoff Strategy

Add to `SyncWorker.ts`:

```typescript
private getBackoffDelay(attempts: number): number {
  // Attempts:  0    1    2    3     4
  // Delays:   1s   2s   4s   8s   16s
  return Math.min(1000 * Math.pow(2, attempts), 30000);
}
```

The delay is applied between retry cycles, not within a single processing pass. The `SyncWorker` reads `attempts` from the queue item and schedules the next run accordingly.

---

## Conflict Resolution Policy

For Phase 6, a **last-write-wins** policy is used. This is appropriate because:

1. Maanyag is currently single-device only (no multi-device sync).
2. Receipt data is immutable once confirmed — the user doesn't edit receipts on the server.
3. Cloud sync is append-only for receipts.

**Conflict definition:** A receipt exists in Supabase with a different `updatedAt` than the local SQLite record.

**Resolution:** Local data wins. The local record is upserted to Supabase unconditionally.

This policy is documented in ADR-004. It will be revisited when multi-device sync is introduced.

---

## Architecture Rules

1. `SyncWorker` MUST be stateless between runs. Each `processQueue()` call reads fresh queue state.
2. Exponential backoff is enforced by `SyncWorker` — `SyncQueue` only tracks `attempts`. The worker computes the delay.
3. `SyncStatusBadge` reads `syncStatus` from the `Receipt` domain entity — it MUST NOT read the `sync_queue` table directly.
4. `useNetworkStatus` triggers `SyncWorker.run()` on network restoration — this is the only trigger in Phase 6. Background interval triggers are Phase 7.
5. If `attempts >= 5`, the item is marked `FAILED` and moved to `ARCHIVED` status. No further automatic retries. User can manually trigger a retry from the receipt detail screen.
6. `SyncStatusBadge` is a shared UI component — it belongs in `src/shared/ui/`, not in any feature folder.

---

## Acceptance Criteria

- [ ] Receipt cards in Vault show sync status badge.
- [ ] Badge updates from QUEUED → SYNCING → SYNCED as sync progresses.
- [ ] Failed items show FAILED badge with a "Retry" tap handler.
- [ ] `SyncWorker` retries failed items with exponential backoff.
- [ ] Items with `attempts >= 5` are permanently marked FAILED.
- [ ] When device regains connectivity, `SyncWorker.run()` is triggered automatically.
- [ ] Offline scan → confirm → verify status shows PENDING/QUEUED.
- [ ] `npm run typecheck` passes with 0 errors.
- [ ] `npm test` passes (all tests).

---

## Manual Test Plan

1. Enable airplane mode.
2. Scan and confirm a receipt.
3. Navigate to Vault — verify badge shows "Pending" or "Queued".
4. Disable airplane mode.
5. Verify badge transitions to "Syncing..." then "Synced" (Phase 7 required for full Synced state).
6. Simulate 5 failed retries (mock) — verify badge shows "Failed" with retry option.
7. Tap "Retry" on failed badge — verify item re-enters queue.

---

## Automated Test Requirements

```typescript
// src/core/sync/SyncWorker.test.ts (extend existing)
// - Test: exponential backoff delay doubles on each attempt
// - Test: item with attempts = 5 → marked FAILED, not SYNCING
// - Test: processQueue calls SyncQueue.getNextBatch with correct limit

// src/shared/ui/SyncStatusBadge.test.ts (new)
// - Test: SYNCED → renders green checkmark
// - Test: FAILED → renders red X with retry button
// - Test: SYNCING → renders spinner
```

---

## Exit Criteria

Phase 6 is complete when:

1. `SyncStatusBadge` renders correctly for all 5 status values.
2. `SyncWorker` retries with exponential backoff.
3. `useNetworkStatus` triggers sync worker on network restoration.
4. `useSyncStatus` hook provides per-receipt sync status.
5. At least 4 unit tests added.
6. `npm run typecheck` passes with 0 errors.
7. `npm test` passes (all tests).
