# 00 — Master Architecture: Maanyag Receipt Scanner

**Version:** 1.0  
**Status:** APPROVED  
**Author:** Principal Software Architect  
**Last Updated:** 2026-08-03

---

## 1. System Vision

The Maanyag Receipt Scanner is the primary data-entry gateway for the entire application. Every downstream feature — expenses, budgets, bill reminders, vault, analytics, and AI financial insights — originates from a scanned receipt. The scanner must therefore be:

- **Reliable**: every real receipt captured must produce a persisted, correct record.
- **Offline-first**: the full pipeline from capture to SQLite persistence must work with zero network connectivity.
- **Recoverable**: any step that requires network (Cloudinary upload, Supabase sync, Gemini parsing) is deferred and retried through the existing `SyncQueue` / `SyncWorker` infrastructure.
- **Non-destructive**: user corrections during the review step override AI-parsed values, not the reverse.
- **Extensible**: adding a new OCR engine, AI provider, or cloud storage backend requires adding one new adapter, not rewriting the pipeline.

---

## 2. Complete End-to-End Pipeline

```
┌──────────────────────────────────────────────────────────────────┐
│  USER ACTION                                                      │
│                                                                   │
│  Tap Scan Tab                                                     │
└───────────────────────────────┬──────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  PHASE 1 — CAMERA LAYER (src/features/scanner/components/)              │
│                                                                         │
│  PermissionsManager.requestCameraPermission()                           │
│           ↓                                                             │
│  expo-camera <CameraView>                                               │
│    ├── Flash control (off / on / auto)                                  │
│    ├── Zoom pinch gesture                                               │
│    ├── Tap-to-focus                                                     │
│    └── Gallery import (expo-image-picker)                               │
│           ↓                                                             │
│  Capture: camera.takePictureAsync({ quality: 0.9, base64: false })      │
│           ↓                                                             │
│  rawUri (local file://)                                                 │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  PHASE 2 — PROCESSING PIPELINE (src/features/scanner/services/)         │
│                                                                         │
│  ImageOptimizer.optimizeForOCR(rawUri)                                  │
│    → resize: 1200px wide, JPEG 85%, contrast enhance                    │
│           ↓                                                             │
│  ImageOptimizer.compressToWebP(rawUri)                                  │
│    → resize: 800px wide, WebP 75%, archival copy                        │
│           ↓                                                             │
│  OCREngine.extractText(optimizedUri)           [NEW - Phase 2]          │
│    → expo-camera frame / Tesseract / Vision API stub                    │
│           ↓                                                             │
│  RuleEngine.processRawText(ocrText)            [EXISTING]               │
│    → ReceiptTemplateRegistry regex matching                             │
│    → Returns ParsedReceiptData | null                                   │
│           ↓ (if null)                                                   │
│  GeminiAIProvider.extractReceiptData(ocrText)  [EXISTING]               │
│    → Gemini 2.5 Flash JSON extraction                                   │
│           ↓                                                             │
│  RuleEngine.generateFingerprint(...)           [EXISTING]               │
│    → SHA256 duplicate detection                                         │
│           ↓                                                             │
│  SQLiteReceiptRepository.getByFingerprint()    [EXISTING]               │
│    → isDuplicate flag                                                   │
│           ↓                                                             │
│  ScanReviewData emitted → scanner.store.ts                              │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  RECEIPT REVIEW STEP (src/features/scanner/components/)                 │
│                                                                         │
│  ReceiptReviewModal.tsx                        [EXISTING]               │
│    ├── User reviews & corrects parsed fields                            │
│    ├── Duplicate warning banner                                         │
│    ├── Scan Presets control (FIBECO/WATER/PLDT/GCASH)                   │
│    └── Confirm / Discard buttons                                        │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  PHASE 3 — PDF GENERATION (src/features/scanner/services/)              │
│                                                                         │
│  ReceiptPDFGenerator.generate(reviewData, confirmedFields)  [NEW]       │
│    → react-native-html-to-pdf / expo-print                             │
│    → Structured PDF: merchant, amount, date, OCR text, QR code         │
│    → Named: {merchant}_{date}_{ref}.pdf                                 │
│    → Stored in expo-file-system DocumentDirectory                       │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  PHASE 4 — LOCAL PERSISTENCE (src/features/receipts/ & expenses/)       │
│                                                                         │
│  ConfirmAndSaveReceiptUseCase.execute(dto)     [EXISTING - extend]      │
│    ├── SQLiteReceiptRepository.create()                                 │
│    │     → originalImagePath, webpImagePath, pdfPath (NEW field)        │
│    │     → rawOcrText, parsedJson, fingerprint                          │
│    │     → syncStatus: 'PENDING'                                        │
│    ├── SQLiteExpenseRepository.create()                                 │
│    │     → linked receiptId, category, amount, date                     │
│    ├── NotificationService.scheduleBillReminders()  [EXISTING]         │
│    │     → if dueDate present                                           │
│    └── SyncQueue.enqueue('receipt', id, 'INSERT', payload)             │
│          SyncQueue.enqueue('expense', id, 'INSERT', payload)           │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  PHASE 5 — DASHBOARD & VAULT INTEGRATION                                │
│                                                                         │
│  React Query cache invalidation (useScanPipelineMutation) [EXISTING]    │
│    queryClient.invalidateQueries(['receipts'])                          │
│    queryClient.invalidateQueries(['expenses'])                          │
│    queryClient.invalidateQueries(['dashboard-metrics'])                 │
│           ↓                                                             │
│  DashboardAggregatorService.getSnapshot()      [EXISTING]               │
│    → Refreshes DashboardSnapshot from SQLite                            │
│    → Hero card, Quick Stats, Recent Receipts, AI Insights               │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  PHASE 6 — OFFLINE SYNC QUEUE                                           │
│                                                                         │
│  SyncQueue (existing)              [EXISTING]                           │
│    → Items enqueued: receipt + expense + image_upload + pdf_upload      │
│    → Status: QUEUED → SYNCING → SYNCED | FAILED                        │
│    → Max 5 retry attempts                                               │
│    → Exponential backoff: 1s, 2s, 4s, 8s, 16s                         │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  PHASE 7 — CLOUD SYNC                                                   │
│                                                                         │
│  SyncWorker.processQueue()         [EXISTING]                           │
│    ├── CloudinaryService.uploadImage(webpUri)   [EXISTING]              │
│    │     → Updates receipt.cloudinaryUrl & cloudinaryPublicId           │
│    ├── CloudinaryService.uploadPDF(pdfPath)     [NEW]                   │
│    │     → Updates receipt.pdfCloudinaryUrl                             │
│    └── Supabase upsert: receipts, expenses tables                       │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  DOWNSTREAM CONSUMERS                                                   │
│                                                                         │
│  Analytics Feature   → reads expenses table                             │
│  Vault Feature       → reads receipts table                             │
│  Dashboard Feature   → DashboardAggregatorService                       │
│  AI Insights         → GenerateFinancialInsightsUseCase                 │
│  Bill Reminders      → reads reminder / due dates                       │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Component Responsibilities

| Component | Layer | Responsibility |
|---|---|---|
| `PermissionsManager` | Core | Request & check camera / notification permissions |
| `CameraViewport` | Presentation | Render live camera preview, capture, gallery import controls |
| `ImageOptimizer` | Domain Service | JPEG optimization for OCR; WebP compression for archive |
| `OCREngine` | Infrastructure | Extract raw text from image (new adapter, Phase 2) |
| `RuleEngine` | Infrastructure | Template regex matching + SHA256 fingerprinting |
| `ReceiptTemplateRegistry` | Infrastructure | Known merchant OCR templates |
| `GeminiAIProvider` | Infrastructure | Gemini 2.5 Flash AI parsing fallback |
| `ReceiptProcessingPipeline` | Application Service | Orchestrates steps 1–7 of processing |
| `ReceiptPDFGenerator` | Domain Service | Generates structured receipt PDF (Phase 3) |
| `ReceiptReviewModal` | Presentation | User review & field correction step |
| `ConfirmAndSaveReceiptUseCase` | Use Case | Orchestrates local persistence transaction |
| `SyncQueue` | Core | Persistent retry queue for all cloud operations |
| `SyncWorker` | Core | Processes queue: Cloudinary uploads + Supabase upserts |
| `CloudinaryService` | Infrastructure | Image & PDF upload to Cloudinary |
| `SQLiteReceiptRepository` | Repository | Local receipt CRUD |
| `SQLiteExpenseRepository` | Repository | Local expense CRUD |
| `DashboardAggregatorService` | Application Service | Aggregates all downstream data into DashboardSnapshot |

---

## 4. Dependency Direction

```
Presentation (UI Components)
       ↓
Application (Use Cases, Hooks, Pipeline Services)
       ↓
Domain (Entities, Value Objects, Repository Interfaces)
       ↓
Infrastructure (SQLite, Cloudinary, Supabase, Gemini, RuleEngine)
       ↓
Core (Logger, SyncQueue, Permissions, Notifications, Config)
```

**Rules:**
- Outer layers depend on inner layers only.
- Inner layers never import from outer layers.
- Dependency inversion: Use Cases depend on repository *interfaces*, not implementations.
- Infrastructure adapters implement domain interfaces.

---

## 5. Domain Boundaries

| Bounded Context | Owns | Does NOT Own |
|---|---|---|
| **Scanner** | Camera capture, image optimization, OCR orchestration, review flow | Persistence, sync, analytics |
| **Receipts** | Receipt entity, receipt repository, receipt domain rules | Expense creation, sync decisions |
| **Expenses** | Expense entity, expense repository, category rules | Receipt parsing, image storage |
| **Sync** | Queue, retry, conflict resolution | Business data shapes or upload destinations |
| **Infrastructure** | HTTP adapters (Cloudinary, Supabase, Gemini) | Business rules, domain logic |

---

## 6. Offline Flow

```
Network Unavailable
       ↓
ImageOptimizer runs locally        ✅ Always works
OCR (on-device)                    ✅ Always works (Phase 2: local OCR adapter)
RuleEngine.processRawText()        ✅ Always works
GeminiAIProvider                   ⚠️  Returns [] — skipped, manual review only
ConfirmAndSaveReceiptUseCase       ✅ Writes to SQLite (syncStatus: 'PENDING')
SyncQueue.enqueue(...)             ✅ Written to SQLite sync_queue table
CloudinaryService.uploadImage()    ❌ Deferred — SyncWorker retries when online
Supabase upsert                    ❌ Deferred — SyncWorker retries when online
```

**User Experience during offline:**
- Receipt is fully saved locally.
- A sync status indicator shows "Pending upload."
- When connectivity is restored, SyncWorker processes queue automatically.

---

## 7. Error Flow

| Error Point | Error Type | Recovery Strategy |
|---|---|---|
| Camera permission denied | Permissions | Show permission denial modal with deep-link to Settings |
| Capture fails (hardware) | Device error | Show retry prompt; log error |
| ImageOptimizer fails | Processing error | Fallback to rawUri; log WARN |
| OCR extraction fails | Infrastructure | Set ocrText = ''; fall through to Gemini |
| Gemini API fails | Network/Auth | Return `[]`; user manually fills review form |
| RuleEngine match fails | Parser | parsedVia = 'MANUAL'; pass null to review |
| PDF generation fails | File system | Log error; skip PDF; continue without PDF field |
| SQLite write fails | Database | Throw — do NOT enqueue sync for uncommitted data |
| Cloudinary upload fails | Network | SyncWorker retries up to 5 times; status = 'FAILED' |
| Supabase upsert fails | Network/Auth | SyncWorker retries up to 5 times; status = 'FAILED' |

---

## 8. Key Architectural Constraints

1. `ReceiptProcessingPipeline` is **NOT** a repository. It is an orchestrating application service.
2. `CameraViewport` is a **dumb** presentation component. Zero business logic.
3. `ScannerStore` (Zustand) holds **transient UI state only** (processing flag, reviewData). It is NOT a cache or repository.
4. All SQLite writes inside `ConfirmAndSaveReceiptUseCase` must be **transactional**: if expense creation fails, receipt row must be rolled back.
5. `pdfPath` (Phase 3) is added to the `Receipt` domain entity — it is nullable and must not break existing persistence.
6. `GeminiAIProvider.extractReceiptData()` accepts **OCR text**, not base64 images. It is a text-to-JSON parser, not a vision model.
7. The existing `ProcessScanPresetUseCase` is a **development testing utility only** and must not appear in production build flows.

---

## 9. Future Extensibility Points

| Extension | How |
|---|---|
| New OCR engine (e.g., Google Vision, AWS Textract) | Add new adapter implementing `IOCREngine` interface (Phase 2) |
| New AI parser (Claude, OpenAI) | Add new adapter implementing `AIProvider` interface (existing) |
| New cloud storage (S3, Firebase) | Add new adapter implementing `ICloudStorageService` interface |
| Multi-page receipt scanning | `ReceiptProcessingPipeline` accepts `string[]` of URIs |
| AI-assisted category correction | `GenerateFinancialInsightsUseCase` reads confirmed categories |
| Receipt sharing / export | PDF already generated (Phase 3) — add share sheet action |
| QR code embedded in PDF | ReceiptPDFGenerator accepts optional QR data payload |

---

## 10. Existing Files — DO NOT MODIFY WITHOUT CAUSE

| File | Reason |
|---|---|
| `src/features/scanner/store/scanner.store.ts` | Stable Zustand slice. Only extend `ScanReviewData` if fields are needed. |
| `src/features/scanner/validation/reviewSchema.ts` | Stable Zod schema. Only add optional fields. |
| `src/features/receipts/domain/Receipt.ts` | Domain contract. Only add nullable fields; never remove. |
| `src/core/sync/SyncQueue.ts` | Core infrastructure. Do not modify. |
| `src/core/sync/SyncWorker.ts` | Core infrastructure. Extend only. |
| `src/infrastructure/ai/AIProvider.ts` | Interface contract. Do not change signature. |
| `src/features/receipts/repositories/SQLiteReceiptRepository.ts` | Repository implementation. Only add new query methods. |
| `src/features/expenses/repositories/SQLiteExpenseRepository.ts` | Repository implementation. Only add new query methods. |
