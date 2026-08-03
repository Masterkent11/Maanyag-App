# CHECKLIST — Enterprise Receipt Scanner Implementation

**Status tracking for all 8 implementation phases.**  
Updated by the implementing agent after each phase completes.

---

## Phase Completion Status

| Phase | Name | Status | `typecheck` | `npm test` | Agent Sign-off |
|---|---|---|---|---|---|
| Phase 1 | Camera Layer | ✅ COMPLETE | ✅ 0 errors | ✅ 32 pass | ✅ Passed |
| Phase 2 | Processing Pipeline | ✅ COMPLETE | ✅ 0 errors | ✅ 35 pass | ✅ Passed |
| Phase 3 | PDF Generation | ✅ COMPLETE | ✅ 0 errors | ✅ 41 pass | ✅ Passed |
| Phase 4 | Local Persistence | ✅ COMPLETE | ✅ 0 errors | ✅ 47 pass | ✅ Passed |
| Phase 5 | Dashboard Integration | ✅ COMPLETE | ✅ 0 errors | ✅ 49 pass | ✅ Passed |
| Phase 6 | Offline Sync | ✅ COMPLETE | ✅ 0 errors | ✅ 57 pass | ✅ Passed |
| Phase 7 | Cloud Sync | ✅ COMPLETE | ✅ 0 errors | ✅ 59 pass | ✅ Passed |
| Phase 8 | QA & Testing | ⬜ NOT STARTED | — | — | — |

**Status Legend:**  
⬜ NOT STARTED | 🟡 IN PROGRESS | ✅ COMPLETE | ❌ BLOCKED

---

## Pre-Implementation Checklist

Before starting any phase, verify:

- [x] `npm run typecheck` currently passes (0 errors baseline).
- [x] `npm test` currently passes (32 tests baseline).
- [x] `npm start` runs without fatal errors.
- [x] Physical device (iOS or Android) is available for Phase 1 camera testing.

---

## Phase 1: Camera Layer

**Reference:** [01_PHASE_CAMERA.md](./01_PHASE_CAMERA.md)

- [x] `CameraViewport.tsx` replaced with live camera preview.
- [x] `useCameraPermission.ts` hook created and tested.
- [x] `useGalleryImport.ts` hook created and tested.
- [x] `scanner.store.ts` extended with `capturedUri` field.
- [x] Flash toggle (3 states) working.
- [x] Pinch-to-zoom working.
- [x] Tap-to-focus working.
- [x] Capture stores URI in store.
- [x] Gallery import stores URI in store.
- [x] Retake clears `capturedUri`.
- [x] Simulator fallback (no crash).
- [x] `npm run typecheck` — ✅ 0 errors
- [x] `npm test` — ✅ all pass
- [x] 6 new unit tests added (useCameraPermission & useGalleryImport)

---

## Phase 2: Processing Pipeline

**Reference:** [02_PHASE_PROCESSING_PIPELINE.md](./02_PHASE_PROCESSING_PIPELINE.md)

- [x] `IOCREngine` interface created at `src/infrastructure/ocr/IOCREngine.ts`.
- [x] `ExpoVisionOCREngine` adapter implemented.
- [x] `ReceiptProcessingPipeline` refactored to accept `IOCREngine` via constructor.
- [x] OCR hardcoded stub removed from `ReceiptProcessingPipeline.ts`.
- [x] `useCameraCapturePipeline.ts` hook created.
- [x] Pipeline triggered automatically when `capturedUri` is set.
- [x] `ReceiptReviewModal` opens with real parsed data from real photos.
- [x] Duplicate detection working.
- [x] OCR failure → graceful empty review modal.
- [x] Processing spinner renders.
- [x] `npm run typecheck` — ✅ 0 errors
- [x] `npm test` — ✅ all pass
- [x] 3 new unit tests added (ExpoVisionOCREngine & ReceiptProcessingPipeline pipeline test)

---

## Phase 3: PDF Generation

**Reference:** [03_PHASE_PDF_GENERATION.md](./03_PHASE_PDF_GENERATION.md)

- [x] `ReceiptPDFGenerator` service created at `src/features/scanner/services/ReceiptPDFGenerator.ts`.
- [x] PDF template includes: merchant, amount, date, dueDate, referenceNumber, OCR text, watermark.
- [x] File naming strategy: `{MERCHANT}_{DATE}_{REF}.pdf`.
- [x] PDF stored in `expo-file-system` `documentDirectory`.
- [x] `pdfPath` added to `Receipt` domain entity (nullable).
- [x] `pdfPath` added to `ScanReviewData`.
- [x] `ReceiptReviewModal` calls `ReceiptPDFGenerator.generate()` before `ConfirmAndSaveReceiptUseCase`.
- [x] PDF generation failure does not block confirmation.
- [x] `npm run typecheck` — ✅ 0 errors
- [x] `npm test` — ✅ all pass
- [x] 6 new unit tests added (ReceiptPDFGenerator.test.ts)

---

## Phase 4: Local Persistence

**Reference:** [04_PHASE_LOCAL_PERSISTENCE.md](./04_PHASE_LOCAL_PERSISTENCE.md)

- [x] `ConfirmAndSaveReceiptUseCase` uses `withTransactionAsync`.
- [x] `pdfPath` persisted in receipt SQLite row.
- [x] Transaction rollback verified (if expense fails, receipt rolled back).
- [x] 4 sync queue items enqueued: receipt INSERT, expense INSERT, image UPDATE, PDF UPDATE.
- [x] Notification scheduled outside transaction.
- [x] Duplicate protection: `DuplicateReceiptError` thrown when `allowDuplicate = false`.
- [x] "Save Anyway" flow works for duplicates.
- [x] `npm run typecheck` — ✅ 0 errors
- [x] `npm test` — ✅ all pass
- [x] 6 new unit tests added (ConfirmAndSaveReceiptUseCase.test.ts)

---

## Phase 5: Dashboard Integration

**Reference:** [05_PHASE_DASHBOARD_INTEGRATION.md](./05_PHASE_DASHBOARD_INTEGRATION.md)

- [x] All query keys audited: `['receipts']`, `['expenses']`, `['dashboard-metrics']`, `['dashboard-snapshot']`.
- [x] `useDashboardQuery` has `staleTime: 0`.
- [x] `useReceiptsQuery` sorts by `createdAt DESC`.
- [x] Dashboard reflects new receipt within 1 second.
- [x] `RecentReceiptsList` shows new receipt at top.
- [x] `QuickStatsRow` receipt count increments.
- [x] Vault screen shows new receipt.
- [x] `npm run typecheck` — ✅ 0 errors
- [x] `npm test` — ✅ all pass
- [x] 2 new unit tests added (useDashboardQuery.test.ts & useScanPipelineMutation.test.ts)

---

## Phase 6: Offline Sync

**Reference:** [06_PHASE_OFFLINE_SYNC.md](./06_PHASE_OFFLINE_SYNC.md)

- [x] `SyncStatusBadge` component created in `src/shared/ui/`.
- [x] Vault receipt cards display sync status badge.
- [x] Badge renders correctly for all 5 statuses (`PENDING`, `QUEUED`, `SYNCING`, `SYNCED`, `FAILED`).
- [x] `useNetworkStatus.ts` hook created using `expo-network`.
- [x] Network restoration triggers `SyncWorker.run()`.
- [x] Exponential backoff: 1s, 2s, 4s, 8s, 16s, 30s.
- [x] Items with 5 failures permanently marked ARCHIVED/FAILED.
- [x] Retry tap handler working on FAILED badge.
- [x] `useSyncStatus.ts` hook provides per-receipt status.
- [x] `npm run typecheck` — ✅ 0 errors
- [x] `npm test` — ✅ all pass
- [x] 8 new unit tests added (SyncStatusBadge.test.ts, useSyncStatus.test.ts, useNetworkStatus.test.ts, SyncEngine.test.ts)

---

## Phase 7: Cloud Sync

**Reference:** [07_PHASE_CLOUD_SYNC.md](./07_PHASE_CLOUD_SYNC.md)

- [x] `CloudinaryService.uploadPDF()` method implemented.
- [x] `SyncWorker` handles image_upload and pdf_upload entity types.
- [x] `SQLiteReceiptRepository.updateCloudUrls()` method added.
- [x] WebP image uploaded to Cloudinary after sync.
- [x] PDF uploaded to Cloudinary if pdfPath present.
- [x] Receipt and expense upserted to Supabase.
- [x] `cloudinaryUrl` and `pdfCloudinaryUrl` updated in SQLite.
- [x] `syncStatus` updated to `'SYNCED'` in SQLite.
- [x] Background sync triggered on app foreground (AppState).
- [x] `npm run typecheck` — ✅ 0 errors
- [x] `npm test` — ✅ all pass
- [x] 2 new unit tests added (CloudinaryService.uploadPDF & SyncTrigger.test.ts)

---

## Phase 8: QA & Testing

**Reference:** [08_PHASE_QA_AND_TESTING.md](./08_PHASE_QA_AND_TESTING.md)

- [ ] All unit tests passing (target: 56+ tests).
- [ ] Integration test suite complete (5 scenarios).
- [ ] Manual test plan complete — all P0 items on physical device.
- [ ] Manual test plan complete — all P1 items on physical device.
- [ ] Performance benchmarks within targets.
- [ ] Edge case matrix validated.
- [ ] Architecture compliance checklist complete.
- [ ] `npm run typecheck` — ✅ 0 errors
- [ ] `npm test` — ✅ all pass

---

## Production Release Gate

All of the following must be true before production release:

```
✅ Phase 1 COMPLETE
✅ Phase 2 COMPLETE
✅ Phase 3 COMPLETE
✅ Phase 4 COMPLETE
✅ Phase 5 COMPLETE
✅ Phase 6 COMPLETE
✅ Phase 7 COMPLETE
✅ Phase 8 COMPLETE
✅ npm run typecheck → 0 errors
✅ npm test → 56+ tests passing
✅ No hardcoded credentials
✅ No demo/mock data in production code paths
✅ ProcessScanPresetUseCase wrapped in __DEV__ guard
```
