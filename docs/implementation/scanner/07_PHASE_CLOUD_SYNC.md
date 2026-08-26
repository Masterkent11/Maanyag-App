# 07 — Phase 7: Cloud Sync

**Phase Status:** PARTIAL — `CloudinaryService` and `SyncWorker` exist; PDF upload and background sync are not implemented  
**Depends On:** Phase 6 (sync queue must be populated and retry strategy in place)  
**Blocks:** Phase 8 (QA validates full end-to-end cloud flow)

---

## Objective

Implement cloud synchronization for receipt images, PDFs, and metadata. The `SyncWorker` processes the queue and performs:
1. Upload WebP receipt image to Cloudinary.
2. Upload PDF receipt document to Cloudinary (if `pdfPath` present).
3. Upsert receipt metadata to Supabase.
4. Upsert expense metadata to Supabase.
5. Update local SQLite records with cloud URLs and `syncStatus: 'SYNCED'`.

---

## Scope

| In Scope | Out of Scope |
|---|---|
| `SyncWorker` processes image upload items | Supabase real-time subscription |
| `CloudinaryService.uploadPDF()` (new method) | Multi-device conflict resolution |
| Supabase upsert for receipts + expenses | AI insight cloud triggering |
| Update local `cloudinaryUrl` + `pdfCloudinaryUrl` after upload | Analytics cloud push |
| Background sync trigger via `AppState` | Push notification on sync complete |

---

## Files Allowed To Modify

| File | Change Type |
|---|---|
| `src/core/sync/SyncWorker.ts` | Handle image_upload and pdf_upload entity types |
| `src/infrastructure/cloudinary/CloudinaryService.ts` | Add `uploadPDF()` method |
| `src/features/receipts/repositories/SQLiteReceiptRepository.ts` | Add `updateCloudUrls()` method |

---

## Files NOT Allowed To Modify

| File | Reason |
|---|---|
| `src/core/sync/SyncQueue.ts` | Core infrastructure — stable |
| `src/infrastructure/supabase/client.ts` | Already configured |
| `src/features/receipts/domain/Receipt.ts` | Already has cloud URL fields from Phase 3 |
| Any presentation component | Phase 6 handles UI; Phase 7 is backend only |

---

## Existing Components To Reuse

| Component | How Used |
|---|---|
| `CloudinaryService.uploadImage()` | Already used for WebP upload (extend for PDF) |
| `SyncQueue.getNextBatch()` | Read items to process |
| `SyncQueue.markStatus()` | Mark SYNCING / FAILED / ARCHIVED |
| `SyncQueue.remove()` | Remove on success |
| `supabase` client | For upsert calls |
| `env.ts` | `CLOUDINARY_*` and `SUPABASE_*` credentials |

---

## New Components Required

### `CloudinaryService.uploadPDF()` Method

```typescript
// Add to src/infrastructure/cloudinary/CloudinaryService.ts

static async uploadPDF(
  pdfUri: string,
  folder: string = 'receipts/pdfs'
): Promise<{ secure_url: string; public_id: string }> {
  // 1. Read file as base64 from expo-file-system
  // 2. POST to Cloudinary upload endpoint with resource_type: 'raw'
  // 3. Return { secure_url, public_id }
  // On failure: throw with structured CloudinaryUploadError
}
```

### `SyncWorker` Handler Dispatch

The `SyncWorker` must dispatch on `entityType` from the queue item:

```typescript
// Extend SyncWorker.ts processSingleItem() or equivalent:

switch (item.entityType) {
  case 'receipt':
    // Upsert receipt metadata to Supabase
    break;

  case 'expense':
    // Upsert expense metadata to Supabase
    break;

  // NEW in Phase 7:
  case 'receipt_image_upload':  // or use a convention from SyncQueue entityType
    const { webpUri, receiptId } = JSON.parse(item.payload);
    const result = await CloudinaryService.uploadImage(webpUri, 'receipts');
    await receiptRepo.updateCloudUrls(receiptId, { cloudinaryUrl: result.secure_url, cloudinaryPublicId: result.public_id });
    break;

  case 'receipt_pdf_upload':
    const { pdfPath, receiptId } = JSON.parse(item.payload);
    const pdfResult = await CloudinaryService.uploadPDF(pdfPath, 'receipts/pdfs');
    await receiptRepo.updateCloudUrls(receiptId, { pdfCloudinaryUrl: pdfResult.secure_url });
    break;
}
```

> **Note:** `SyncItem.entityType` currently supports: `'expense' | 'receipt' | 'reminder' | 'budget' | 'notification' | 'profile' | 'ocr_job' | 'ai_insight'`. For Phase 7, image and PDF uploads can use `'receipt'` entity type with a distinguishing `action` value (e.g., `action: 'UPLOAD_IMAGE'` and `action: 'UPLOAD_PDF'`), which avoids changing the SyncQueue schema.

### `SQLiteReceiptRepository.updateCloudUrls()` Method

```typescript
// Add to SQLiteReceiptRepository:
async updateCloudUrls(receiptId: string, urls: {
  cloudinaryUrl?: string;
  cloudinaryPublicId?: string;
  pdfCloudinaryUrl?: string;
}): Promise<void>;

// Also update syncStatus = 'SYNCED' and updatedAt when called
```

### `AppState` Background Trigger

```typescript
// src/core/sync/SyncTrigger.ts (new)
// Uses: React Native AppState API
// On state change: 'background' → 'active': trigger SyncWorker.run()
// This is the simplest background trigger. Full background tasks are an SDK limitation
// in Expo managed workflow and require expo-background-fetch (deferred to future phase).
```

---

## Supabase Upsert Schema

The following Supabase table columns must exist (verify or create via SQL migration):

**`receipts` table:**
```sql
id, user_id, merchant, amount, date, due_date, reference_number,
cloudinary_url, cloudinary_public_id, pdf_cloudinary_url,
raw_ocr_text, fingerprint, confidence_score, sync_status,
created_at, updated_at
```

**`expenses` table:**
```sql
id, user_id, receipt_id, title, amount, category, date,
is_utility, created_at, updated_at
```

If columns are missing, add them via Supabase dashboard migration before implementing this phase.

---

## Architecture Rules

1. `SyncWorker` MUST update the local SQLite record with cloud URLs **after** a successful upload — never before.
2. `SyncWorker` MUST mark the sync item `FAILED` (not throw) when Cloudinary returns an error. The queue item remains for retry.
3. If Supabase upsert fails, the local receipt is still considered "locally saved." Only cloud status is affected.
4. Cloud credentials (API keys, secrets) MUST only be read from `env.ts` in the infrastructure layer. Never hardcoded in the SyncWorker.
5. Background sync via `AppState` is a best-effort implementation. It does not replace a proper background task (future enhancement).
6. The `SyncWorker` MUST process items sequentially, not in parallel, to avoid race conditions on the same receipt.

---

## Acceptance Criteria

- [ ] WebP image is uploaded to Cloudinary after confirming a receipt.
- [ ] `receipt.cloudinaryUrl` is updated in SQLite after successful upload.
- [ ] PDF is uploaded to Cloudinary if `pdfPath` is present.
- [ ] `receipt.pdfCloudinaryUrl` is updated in SQLite after successful PDF upload.
- [ ] Receipt metadata is upserted to Supabase.
- [ ] Expense metadata is upserted to Supabase.
- [ ] `receipt.syncStatus` is updated to `'SYNCED'` in SQLite after full sync.
- [ ] Sync is triggered when app comes to foreground (AppState: active).
- [ ] Failed uploads are retried per Phase 6 backoff strategy.
- [ ] `npm run typecheck` passes with 0 errors.
- [ ] `npm test` passes (all tests).

---

## Manual Test Plan

1. Enable airplane mode. Scan and confirm receipt. Verify PENDING status.
2. Disable airplane mode. Bring app to foreground.
3. Verify Cloudinary dashboard shows new receipt image.
4. Verify Supabase receipts table shows new row.
5. Verify `receipt.cloudinaryUrl` is populated in SQLite (inspect via log).
6. Verify receipt sync badge shows "Synced".
7. Confirm the same with PDF upload.
8. Simulate Cloudinary upload failure (use test environment) — verify FAILED badge and retry.

---

## Automated Test Requirements

```typescript
// src/core/sync/SyncWorker.test.ts (extend existing)
// - Test: receipt entityType → Supabase upsert called
// - Test: image upload entityType → CloudinaryService.uploadImage called
// - Test: pdf upload entityType → CloudinaryService.uploadPDF called
// - Test: CloudinaryService throws → item marked FAILED, not thrown

// src/infrastructure/cloudinary/CloudinaryService.test.ts (extend existing)
// - Test: uploadPDF → POST to correct Cloudinary endpoint with resource_type: 'raw'
// - Test: uploadPDF fails → throws CloudinaryUploadError
```

---

## Exit Criteria

Phase 7 is complete when:

1. Images and PDFs are uploaded to Cloudinary after sync.
2. Receipt and expense metadata upserted to Supabase.
3. Local SQLite updated with cloud URLs.
4. Background sync triggers on app foreground.
5. At least 4 unit tests added.
6. `npm run typecheck` passes with 0 errors.
7. `npm test` passes (all tests).
