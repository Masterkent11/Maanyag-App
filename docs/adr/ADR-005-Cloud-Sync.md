# ADR-005 — Cloud Sync Strategy

**Date:** 2026-08-03  
**Status:** ACCEPTED  
**Deciders:** Principal Software Architect  
**Category:** Infrastructure

---

## Context

Maanyag requires cloud persistence for receipts and expenses to enable:
1. Cross-device access in future releases.
2. Data recovery if the device is lost or reset.
3. Analytics aggregation from a central data store.

Two cloud services are already in use: **Cloudinary** (image storage) and **Supabase** (relational database + auth). This ADR defines how these are used for the scanner's cloud sync phase.

## Decision Drivers

- Must not require network at the time of scanning (offline-first per ADR-004).
- Must reuse existing `SyncQueue` and `SyncWorker` infrastructure.
- Must not duplicate or replace existing `CloudinaryService` or `supabase` client.
- Image and PDF files must be stored separately from metadata.
- Must handle upload failures gracefully with retry.

## Cloud Storage Split

| Data Type | Store | Location |
|---|---|---|
| Receipt WebP image | Cloudinary | `receipts/{userId}/{receiptId}.webp` |
| Receipt PDF document | Cloudinary | `receipts/pdfs/{userId}/{receiptId}.pdf` |
| Receipt metadata | Supabase PostgreSQL | `receipts` table |
| Expense metadata | Supabase PostgreSQL | `expenses` table |
| Auth tokens | Supabase Auth | Managed by Supabase |

## Why Cloudinary for Images and PDFs?

Cloudinary is already configured in the project and used for image upload. It provides:
- CDN delivery for images.
- Transformation API (future: thumbnail generation).
- Stable public URLs for embedding in Supabase receipts records.

Supabase Storage was considered but rejected to avoid introducing a second storage service when Cloudinary is already present and working.

## Sync Flow

```
Phase 4: ConfirmAndSaveReceiptUseCase
  → SQLite receipt row: syncStatus = 'PENDING'
  → SyncQueue: 4 items enqueued (INSERT receipt, INSERT expense, UPLOAD_IMAGE, UPLOAD_PDF)

Phase 7: SyncWorker.processQueue()
  → Item 1: UPLOAD_IMAGE
    → CloudinaryService.uploadImage(webpUri, 'receipts')
    → SQLiteReceiptRepository.updateCloudUrls({ cloudinaryUrl, cloudinaryPublicId })
  → Item 2: UPLOAD_PDF
    → CloudinaryService.uploadPDF(pdfPath, 'receipts/pdfs')
    → SQLiteReceiptRepository.updateCloudUrls({ pdfCloudinaryUrl })
  → Item 3: INSERT receipt
    → supabase.from('receipts').upsert({ ...receiptData, cloudinary_url })
  → Item 4: INSERT expense
    → supabase.from('expenses').upsert({ ...expenseData })
  → SQLite: receipt.syncStatus = 'SYNCED'
```

## Ordering Constraint

Image and PDF uploads MUST complete before the Supabase metadata upsert. This ensures the `cloudinary_url` and `pdf_cloudinary_url` fields are populated in the Supabase record.

Implementation: the sync queue items are processed sequentially (not in parallel). The SyncWorker reads the queue in `created_at ASC` order. The upload items are enqueued before the metadata items in `ConfirmAndSaveReceiptUseCase`.

## Failure Handling

| Failure | Consequence | Recovery |
|---|---|---|
| Cloudinary image upload fails | `cloudinaryUrl = null` in Supabase | Retry via SyncQueue |
| Cloudinary PDF upload fails | `pdfCloudinaryUrl = null` in Supabase | Retry via SyncQueue |
| Supabase receipt upsert fails | Supabase row absent; local SQLite correct | Retry via SyncQueue |
| Supabase expense upsert fails | Supabase row absent; local SQLite correct | Retry via SyncQueue |
| 5 failures on any item | Item → PERMANENTLY FAILED status | Manual retry from Vault screen |

## Supabase RLS Policy (Required)

For secure cloud sync, Supabase Row Level Security must be enabled on `receipts` and `expenses` tables:

```sql
-- Users can only read/write their own receipts
CREATE POLICY "Users own their receipts"
ON receipts
FOR ALL
USING (auth.uid() = user_id);

-- Users can only read/write their own expenses
CREATE POLICY "Users own their expenses"
ON expenses
FOR ALL
USING (auth.uid() = user_id);
```

These policies must be verified before deploying Phase 7.

## `expo-background-fetch` Deferral

Background sync (running `SyncWorker` even when the app is closed) requires `expo-background-fetch`. In Expo managed workflow with SDK 57, `expo-background-fetch` has significant platform limitations:

- iOS: requires `UIBackgroundModes` in app.json (supported in managed workflow).
- Android: unreliable for periodic tasks < 15 minutes.

**Decision:** Background fetch is deferred to a future release. Phase 7 uses `AppState` (foreground trigger) and `useNetworkStatus` (connectivity trigger) only.

## Consequences

- `CloudinaryService.uploadPDF()` method is added.
- `SyncWorker` dispatches on `action` field (`UPLOAD_IMAGE`, `UPLOAD_PDF`, `INSERT`) to differentiate handler logic.
- `SQLiteReceiptRepository.updateCloudUrls()` is added to update cloud URLs post-upload.
- Supabase RLS must be validated before Phase 7 implementation.
- The `receipts` and `expenses` Supabase tables must have `cloudinary_url` and `pdf_cloudinary_url` columns.
