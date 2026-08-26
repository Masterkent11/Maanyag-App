# 08 — Phase 8: QA & Testing

**Phase Status:** NOT STARTED  
**Depends On:** Phases 1–7 (all implementation complete)  
**Blocks:** Production release

---

## Objective

Perform comprehensive quality assurance covering: automated unit and integration tests, manual device testing across multiple screen sizes and OS versions, performance benchmarking, edge case validation, and final architecture compliance review.

---

## Scope

| In Scope | Out of Scope |
|---|---|
| TypeScript compilation verification | New feature development |
| Full unit test suite execution | UI redesigns |
| Integration test for full scan-to-sync flow | Supabase schema changes |
| Manual testing checklist (iOS + Android) | Marketing assets |
| Performance benchmarks (capture, OCR, PDF, sync) | |
| Edge case testing matrix | |
| Architecture compliance audit | |
| Final acceptance sign-off | |

---

## 1. Automated Test Suite Requirements

### Target Coverage

| Area | Minimum Tests | Current |
|---|---|---|
| `CameraViewport` hooks (`useCameraPermission`, `useGalleryImport`) | 4 | 0 |
| `ReceiptProcessingPipeline` | 5 | 1 |
| `IOCREngine` / `ExpoVisionOCREngine` | 3 | 0 |
| `ReceiptPDFGenerator` | 4 | 0 |
| `ConfirmAndSaveReceiptUseCase` | 6 | 0 |
| `SyncWorker` (extend) | 4 | 2 |
| `CloudinaryService.uploadPDF` | 2 | 0 |
| `SyncStatusBadge` | 2 | 0 |
| **Total New Tests** | **30+** | 0 |

### Test Commands

```bash
# Run all tests
npm test

# Run tests with coverage report
npx vitest run --coverage

# Run specific test file
npx vitest run src/features/scanner/services/ReceiptProcessingPipeline.test.ts

# TypeScript check
npm run typecheck
```

### Required Test Coverage Targets

| Layer | Target |
|---|---|
| Use Cases | 90% branch coverage |
| Infrastructure Adapters | 80% branch coverage |
| Domain Services | 90% branch coverage |
| Hooks | 80% branch coverage |
| Presentation Components | Not required (tested manually) |

---

## 2. Integration Test: Full Scan-to-Sync Flow

```typescript
// src/features/scanner/__tests__/ScanToSyncIntegration.test.ts

describe('Scan → Save → Sync Integration', () => {
  it('full happy path: capture → parse → save → queue → sync', async () => {
    // 1. Mock: camera capture → rawUri
    // 2. Mock: OCR engine → FIBECO text
    // 3. Run: ReceiptProcessingPipeline.processReceiptPhoto()
    // 4. Assert: ScanReviewData has merchant='FIBECO', amount=1840
    // 5. Run: ConfirmAndSaveReceiptUseCase.execute()
    // 6. Assert: receipt in SQLite with syncStatus='PENDING'
    // 7. Assert: 4 sync items in sync_queue
    // 8. Run: SyncWorker.processQueue() (mock CloudinaryService + Supabase)
    // 9. Assert: receipt.cloudinaryUrl populated
    // 10. Assert: receipt.syncStatus = 'SYNCED'
  });

  it('offline flow: save locally, sync later', async () => {
    // 1. Simulate no network (mock CloudinaryService to throw)
    // 2. Confirm receipt → verify local save succeeds
    // 3. Restore network → run SyncWorker → verify cloud sync succeeds
  });

  it('duplicate detection: same receipt captured twice', async () => {
    // 1. Process receipt once
    // 2. Process same receipt → isDuplicate = true
    // 3. Assert: allowDuplicate = false → DuplicateReceiptError thrown
    // 4. Assert: allowDuplicate = true → saved as duplicate
  });

  it('OCR failure: falls through to manual entry', async () => {
    // 1. Mock OCR engine to return ''
    // 2. Mock GeminiAIProvider to return fallbackManualData
    // 3. Assert: ScanReviewData.parsed.parsedVia = 'MANUAL'
    // 4. Assert: all fields null / empty
  });

  it('PDF generation failure: save still succeeds', async () => {
    // 1. Mock ReceiptPDFGenerator.generate() to throw
    // 2. Assert: ConfirmAndSaveReceiptUseCase saves receipt with pdfPath = null
    // 3. Assert: 3 sync items queued (no PDF upload item)
  });
});
```

---

## 3. Manual Test Plan (Device)

### 3.1 Device Matrix

| Device | OS | Priority |
|---|---|---|
| iPhone 15 Pro | iOS 17 | P0 — Primary |
| iPhone SE (3rd Gen) | iOS 16 | P1 — Small screen |
| Samsung Galaxy S24 | Android 14 | P1 — Primary Android |
| Samsung Galaxy A53 | Android 13 | P2 — Mid-range Android |
| iOS Simulator (iPhone 15 Pro) | iOS 17 | P0 — Development |
| Android Emulator (Pixel 7) | Android 14 | P1 — Development |

### 3.2 Camera Feature Tests (Phase 1)

- [ ] Camera preview renders on physical iOS device.
- [ ] Camera preview renders on physical Android device.
- [ ] Permission request appears on first launch.
- [ ] Denial shows non-crashing UI with Open Settings link.
- [ ] Flash toggles off → on → auto.
- [ ] Pinch zoom works smoothly (no jank).
- [ ] Tap-to-focus shows focus reticle.
- [ ] Capture button captures and stores URI in store.
- [ ] Gallery import opens system picker and stores URI.
- [ ] Retake resets preview state.
- [ ] Simulator fallback UI renders without crash.

### 3.3 Processing Pipeline Tests (Phase 2)

- [ ] Scanning a real FIBECO bill populates merchant and amount fields.
- [ ] Processing spinner appears during pipeline.
- [ ] Review modal opens after processing completes.
- [ ] Duplicate banner appears for second scan of same receipt.
- [ ] Blank paper scan opens modal with empty fields.

### 3.4 PDF Generation Tests (Phase 3)

- [ ] PDF file exists in DocumentDirectory after confirming receipt.
- [ ] PDF filename follows `{MERCHANT}_{DATE}_{REF}.pdf` format.
- [ ] PDF contains merchant, amount, date, and raw OCR text.
- [ ] PDF generation failure does not crash confirm flow.

### 3.5 Persistence Tests (Phase 4)

- [ ] Receipt appears in Vault after confirming.
- [ ] Expense appears in Expenses screen after confirming.
- [ ] Data persists after force-killing and reopening app.
- [ ] Duplicate protection works (Save Anyway flow).
- [ ] Notification scheduled if dueDate present.

### 3.6 Dashboard Integration Tests (Phase 5)

- [ ] Dashboard spending total updates within 1 second of confirmation.
- [ ] RecentReceiptsList shows new receipt at top.
- [ ] QuickStatsRow receipt count increments by 1.

### 3.7 Offline Sync Tests (Phase 6)

- [ ] Sync badge shows PENDING immediately after save.
- [ ] Sync badge transitions correctly (QUEUED → SYNCING → SYNCED).
- [ ] Failed sync shows FAILED badge with retry option.
- [ ] Items with 5 failures are permanently FAILED.
- [ ] Network restoration triggers sync automatically.

### 3.8 Cloud Sync Tests (Phase 7)

- [ ] WebP image appears in Cloudinary `receipts/` folder after sync.
- [ ] PDF appears in Cloudinary `receipts/pdfs/` folder.
- [ ] Receipt row in Supabase `receipts` table is correct.
- [ ] Expense row in Supabase `expenses` table is correct.
- [ ] `cloudinaryUrl` and `pdfCloudinaryUrl` populated in SQLite.

---

## 4. Performance Benchmarks

| Operation | Target | Measurement Method |
|---|---|---|
| Camera preview launch | < 500ms | Visual stopwatch on device |
| Image optimization (optimizeForOCR) | < 1000ms | `console.time` in ImageOptimizer |
| OCR extraction | < 3000ms | `console.time` in OCREngine |
| Gemini parsing fallback | < 5000ms | `console.time` in GeminiAIProvider |
| PDF generation | < 2000ms | `console.time` in ReceiptPDFGenerator |
| SQLite write (ConfirmAndSave) | < 200ms | `console.time` in UseCase |
| Cloudinary image upload (LTE) | < 8000ms | Network profiler |
| Dashboard refresh after save | < 1000ms | Visual stopwatch |

---

## 5. Edge Case Matrix

| Edge Case | Expected Behavior |
|---|---|
| Receipt with no text | Review modal opens with all fields empty |
| Receipt upside-down | OCR attempts extraction; low confidence → manual review |
| Very dark receipt photo | ImageOptimizer attempts enhancement; OCR may fail gracefully |
| Receipt with non-PHP amounts (USD, etc.) | Amount extracted as-is; category = Others |
| Very long merchant name (>50 chars) | PDF filename truncated to 20 chars |
| dueDate in past | Receipt saved normally; notification NOT scheduled (past date) |
| Network timeout during Cloudinary upload | Marked FAILED; retried per backoff strategy |
| Supabase quota exceeded | Marked FAILED; error logged; no crash |
| App killed during sync | SyncQueue item remains QUEUED; retried on next app open |
| 1000+ receipts in SQLite | Dashboard query performance within 500ms |

---

## 6. Architecture Compliance Checklist

- [ ] No business logic in presentation components (`CameraViewport`, `ReceiptReviewModal`).
- [ ] No repository imports in infrastructure adapters (`GeminiAIProvider`, `CloudinaryService`).
- [ ] No direct SQLite access from use cases (all through repository interfaces).
- [ ] No hardcoded credentials in any source file.
- [ ] No fabricated/demo data in production code paths.
- [ ] `ScannerStore` contains only transient UI state (no persistent business data).
- [ ] `SyncQueue` is the only async communication bridge between use cases and cloud infrastructure.
- [ ] All new infrastructure adapters implement an existing interface (IOCREngine, CloudStorageService).
- [ ] Dependency direction: Presentation → Application → Domain → Infrastructure → Core (never reversed).

---

## 7. Final Exit Criteria (All Phases)

Before production release sign-off:

- [ ] `npm run typecheck` — **0 errors**
- [ ] `npm test` — **all tests pass** (target: 56+ tests across 15+ test files)
- [ ] Manual test plan — **all P0 and P1 items checked** on physical device
- [ ] Performance benchmarks — **all within target**
- [ ] Architecture compliance checklist — **all items checked**
- [ ] No `console.log` calls in production code (only `logger.*`)
- [ ] No hardcoded strings (all in `labels.ts` or `colors.ts`)
- [ ] No `TODO` comments without associated issue numbers
- [ ] All `ProcessScanPresetUseCase` calls wrapped in `__DEV__` guard
