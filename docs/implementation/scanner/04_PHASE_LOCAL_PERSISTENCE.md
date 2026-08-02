# 04 — Phase 4: Local Persistence

**Phase Status:** PARTIAL — `ConfirmAndSaveReceiptUseCase` exists; needs `pdfPath`, transaction safety, and sync queue integration  
**Depends On:** Phase 3 (provides `pdfPath`)  
**Blocks:** Phase 5 (dashboard needs data in SQLite)

---

## Objective

Extend the existing `ConfirmAndSaveReceiptUseCase` to persist:
1. The receipt record with `pdfPath` from Phase 3.
2. The expense record linked to the receipt.
3. A notification reminder if `dueDate` is present.
4. Sync queue entries for both receipt and expense (cloud sync in Phase 7).

Ensure all SQLite writes are **transactional**: if any write fails, no partial data is committed.

---

## Scope

| In Scope | Out of Scope |
|---|---|
| Extend `ConfirmAndSaveReceiptUseCase` with `pdfPath` | Cloud upload (Phase 7) |
| Wrap all SQLite writes in a transaction | Dashboard query invalidation (Phase 5) |
| Enqueue `receipt` and `expense` sync items | Cloudinary upload |
| Graceful handling of duplicate saves | Supabase sync |
| Enqueue `image_upload` and `pdf_upload` sync items | AI insight generation |

---

## Files Allowed To Modify

| File | Change Type |
|---|---|
| `src/features/scanner/usecases/ConfirmAndSaveReceiptUseCase.ts` | Add pdfPath, wrap in transaction, enqueue |
| `src/features/scanner/store/scanner.store.ts` | Already extended in Phase 1 & 3 |
| `src/features/receipts/repositories/SQLiteReceiptRepository.ts` | Add `pdfPath` to `create()` method |
| `src/features/scanner/hooks/useScanPipelineMutation.ts` | No change needed — already invalidates queries |

---

## Files NOT Allowed To Modify

| File | Reason |
|---|---|
| `src/core/sync/SyncQueue.ts` | Core infrastructure — read only |
| `src/core/sync/SyncWorker.ts` | Phase 6/7 concern |
| `src/features/expenses/repositories/SQLiteExpenseRepository.ts` | Already correct — do not change |
| `src/features/receipts/domain/Receipt.ts` | Already updated in Phase 3 |
| Any dashboard file | Phase 5 concern |

---

## Existing Components To Reuse

| Component | How Used |
|---|---|
| `ReceiptRepositoryFactory.getRepository()` | Get receipt repo instance (existing) |
| `ExpenseRepositoryFactory.getRepository()` | Get expense repo instance (existing) |
| `NotificationService.scheduleBillReminders()` | Already called when dueDate present (existing) |
| `SyncQueue.enqueue()` | Enqueue receipt + expense + image + PDF items |
| `getDatabase()` from `infrastructure/sqlite/database.ts` | For raw transaction wrapping |

---

## Transaction Strategy

The current `ConfirmAndSaveReceiptUseCase` makes sequential async calls without transaction wrapping. If `expenseRepo.create()` fails after `receiptRepo.create()` succeeds, there is an orphaned receipt with no matching expense.

**Required fix:**

```typescript
// Use expo-sqlite's transaction support
const db = await getDatabase();

await db.withTransactionAsync(async () => {
  // 1. Save Receipt
  await receiptRepo.create({ ... pdfPath: dto.pdfPath });

  // 2. Create Expense
  await expenseRepo.create({ ... });

  // 3. Enqueue receipt sync
  await SyncQueue.enqueue('receipt', receiptId, 'INSERT', receiptPayload);

  // 4. Enqueue expense sync
  await SyncQueue.enqueue('expense', expenseId, 'INSERT', expensePayload);

  // 5. Enqueue image upload
  await SyncQueue.enqueue('receipt', receiptId + '_img', 'UPDATE', {
    webpUri: dto.reviewData.webpUri,
    cloudFolder: 'receipts',
  });

  // 6. Enqueue PDF upload (if pdfPath exists)
  if (dto.pdfPath) {
    await SyncQueue.enqueue('receipt', receiptId + '_pdf', 'UPDATE', {
      pdfPath: dto.pdfPath,
      cloudFolder: 'receipts/pdfs',
    });
  }
});

// 7. Schedule notification (OUTSIDE transaction — side effects after commit)
if (dto.dueDate) {
  await NotificationService.scheduleBillReminders(dto.merchant, dto.amount, dto.dueDate);
}
```

**Why notification is outside the transaction:**
- Notification scheduling is a side effect with its own error domain.
- Failure to schedule a notification must not roll back a successfully saved receipt.

---

## `ConfirmSaveReceiptDTO` Extension

```typescript
export interface ConfirmSaveReceiptDTO {
  userId: string;
  reviewData: ScanReviewData;
  merchant: string;
  amount: number;
  referenceNumber?: string;
  dueDate?: string;
  category: string;
  pdfPath?: string | null;        // NEW: from Phase 3
}
```

---

## `SQLiteReceiptRepository.create()` Extension

The `create()` method must accept and persist `pdfPath`:

```typescript
// Receipt row already contains: originalImagePath, webpImagePath, cloudinaryUrl...
// Add:
pdfPath: dto.pdfPath ?? null,
pdfCloudinaryUrl: null,  // Populated in Phase 7
```

Verify the SQLite schema includes these columns. If not, a migration must be added to `infrastructure/sqlite/database.ts`.

---

## Duplicate Receipt Handling

Current behavior: `isDuplicate` is detected but the receipt is saved anyway (no guard).

**Phase 4 behavior:**
- If `isDuplicate = true` AND the user did NOT explicitly confirm saving a duplicate (new `allowDuplicate: boolean` flag in DTO), throw `DuplicateReceiptError`.
- `ReceiptReviewModal` already shows a duplicate banner — add a secondary "Save Anyway" button that sets `allowDuplicate: true`.
- If `isDuplicate = false` OR `allowDuplicate = true`, proceed normally.

---

## Architecture Rules

1. All SQLite writes (receipt + expense + sync queue entries) MUST be within a single `withTransactionAsync` call.
2. Notification scheduling is a **side effect** — it MUST be called after the transaction commits, never inside.
3. `ConfirmAndSaveReceiptUseCase` MUST NOT import any presentation-layer module.
4. `pdfPath` is nullable — the use case proceeds normally even if PDF generation failed in Phase 3.
5. The sync queue entries for image and PDF upload are "work items" — they contain the file URI and target cloud folder. `SyncWorker` (Phase 7) reads these and performs the actual upload.
6. Do NOT embed Cloudinary credentials or API keys in the sync payload. The `SyncWorker` reads credentials from `env.ts` at upload time.

---

## Acceptance Criteria

- [ ] `ConfirmAndSaveReceiptUseCase` wraps all SQLite writes in `withTransactionAsync`.
- [ ] Receipt row is saved with `pdfPath` (nullable).
- [ ] Expense row is saved and linked to `receiptId`.
- [ ] Sync queue receives 4 entries: receipt INSERT, expense INSERT, image UPDATE, pdf UPDATE (if pdfPath present).
- [ ] If `expenseRepo.create()` throws, `receiptRepo.create()` is rolled back (no orphaned receipt).
- [ ] Notification is scheduled after transaction commit, not inside.
- [ ] Duplicate detection: user sees "Save Anyway" option for duplicate receipts.
- [ ] `npm run typecheck` passes with 0 errors.
- [ ] `npm test` passes (all tests).

---

## Manual Test Plan

1. Scan and confirm a FIBECO receipt.
2. Open SQLite browser (or log) — verify `receipts` table has 1 new row with `pdfPath` populated.
3. Verify `expenses` table has 1 new row linked to the receipt.
4. Verify `sync_queue` table has 4 new QUEUED entries.
5. Simulate `expenseRepo.create()` throwing an error (mock) — verify `receipts` table is empty after failure.
6. Scan and confirm the same receipt again — verify duplicate banner shows "Save Anyway".
7. Tap "Save Anyway" — verify second receipt is saved with `isDuplicate = true` flag.

---

## Automated Test Requirements

```typescript
// src/features/scanner/usecases/ConfirmAndSaveReceiptUseCase.test.ts (new)
// Mock: receiptRepo, expenseRepo, SyncQueue, NotificationService, getDatabase
// - Test: success path → receipt + expense created + 4 sync items queued
// - Test: expenseRepo throws → transaction rolled back, receiptRepo.create not committed
// - Test: pdfPath = null → 3 sync items queued (no PDF item)
// - Test: dueDate present → NotificationService.scheduleBillReminders called
// - Test: dueDate absent → NotificationService NOT called
// - Test: allowDuplicate = false + isDuplicate = true → throws DuplicateReceiptError
// - Test: allowDuplicate = true + isDuplicate = true → saves normally
```

---

## Exit Criteria

Phase 4 is complete when:

1. `ConfirmAndSaveReceiptUseCase` uses `withTransactionAsync` for all SQLite writes.
2. Receipt and expense are correctly persisted in SQLite.
3. Sync queue receives correct entries.
4. At least 6 unit tests for the use case.
5. `npm run typecheck` passes with 0 errors.
6. `npm test` passes (all tests).
