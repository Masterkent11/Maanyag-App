# 02 — Phase 2: Receipt Processing Pipeline

**Phase Status:** PARTIAL — Pipeline exists; OCR engine is a stub  
**Depends On:** Phase 1 (Camera provides `capturedUri`)  
**Blocks:** Phase 3 (PDF needs `ParsedReceiptData`)

---

## Objective

Wire the camera-captured URI into the existing `ReceiptProcessingPipeline`. Replace the hardcoded OCR stub (line 33) with a real OCR extraction adapter. Ensure the review modal receives real parsed data from a real captured photo.

---

## Scope

| In Scope | Out of Scope |
|---|---|
| Replace OCR stub with real OCR adapter | PDF generation |
| Wire `capturedUri` → `ReceiptProcessingPipeline` | SQLite persistence |
| Expose `IOCREngine` abstraction interface | Cloudinary upload |
| Implement `ExpoVisionOCREngine` adapter | Dashboard refresh |
| Add processing state indicator to `ScanScreen` | Sync queue |
| Populate `ReceiptReviewModal` with real parsed fields | Any Phase 3+ concern |
| Handle pipeline errors gracefully | |

---

## Files Allowed To Modify

| File | Change Type |
|---|---|
| `src/features/scanner/services/ReceiptProcessingPipeline.ts` | Replace OCR stub; inject OCREngine |
| `src/features/scanner/hooks/useScanPipelineMutation.ts` | Add real camera flow alongside preset flow |
| `src/app/(tabs)/scan.tsx` | Observe `capturedUri`; trigger pipeline |
| `src/features/scanner/store/scanner.store.ts` | Already updated in Phase 1 |

---

## Files NOT Allowed To Modify

| File | Reason |
|---|---|
| `src/features/scanner/services/ImageOptimizer.ts` | Already correct — do not change |
| `src/features/scanner/components/ReceiptReviewModal.tsx` | Already correct — do not change |
| `src/features/scanner/validation/reviewSchema.ts` | Already correct — do not change |
| `src/infrastructure/ai/GeminiAIProvider.ts` | Already fixed — do not change |
| `src/infrastructure/parser/ruleEngine.ts` | Do not change |
| `src/infrastructure/parser/ReceiptTemplateRegistry.ts` | Read only |
| Any repository file | Not in scope |

---

## Existing Components To Reuse

| Component | How Used |
|---|---|
| `ImageOptimizer.optimizeForOCR()` | Already called in pipeline — retain |
| `ImageOptimizer.compressToWebP()` | Already called in pipeline — retain |
| `RuleEngine.processRawText()` | Already called — retain |
| `RuleEngine.generateFingerprint()` | Already called — retain |
| `GeminiAIProvider.extractReceiptData()` | Already called as AI fallback — retain |
| `SQLiteReceiptRepository.getByFingerprint()` | Already called for duplicate check — retain |
| `ProcessScanPresetUseCase` | Retain as **developer testing utility only** |
| `useScanPipelineMutation.scanPresetMutation` | Retain for dev testing |

---

## New Components Required

### `IOCREngine` Interface

```typescript
// src/infrastructure/ocr/IOCREngine.ts
export interface IOCREngine {
  readonly name: string;
  extractText(imageUri: string): Promise<string>;
}
```

### `ExpoVisionOCREngine` Adapter

```typescript
// src/infrastructure/ocr/ExpoVisionOCREngine.ts
// Uses: expo-camera or react-native-vision-camera text recognition
// Input: local file URI
// Output: raw OCR string
// On failure: returns '' (empty string — pipeline falls through to Gemini)
// Note: Check Expo SDK 57 compatibility before selecting library
```

> **Note for implementing agent:** At time of writing, `expo-camera` SDK 57 does not expose a direct text recognition API. The recommended approach is one of:
> 1. `@react-native-ml-kit/text-recognition` (Google ML Kit, Android + iOS)
> 2. `react-native-tesseract-ocr` (offline, lower accuracy)
> 3. Send base64 image to Gemini Vision (use `GeminiAIProvider` with image input — extend the provider)
>
> **Preferred:** Option 1 (ML Kit) for offline-capable, on-device OCR with high accuracy.
> Add it with: `npx expo install @react-native-ml-kit/text-recognition`

### `useCameraCapturePipeline.ts` (new hook)

```typescript
// src/features/scanner/hooks/useCameraCapturePipeline.ts
// Observes: scanner.store.capturedUri
// Triggers: ReceiptProcessingPipeline.processReceiptPhoto(capturedUri) when non-null
// Sets: scanner.store.setProcessing(true) / setReviewData(data) / setProcessing(false)
// Resets: scanner.store.setCapturedUri(null) after pipeline consumes it
// Error: logs error, sets processing(false), shows toast
```

---

## ReceiptProcessingPipeline Refactoring

The current pipeline (line 33) has a hardcoded OCR stub:
```typescript
// CURRENT (REMOVE THIS):
const ocrText = simulatedOcrText || 'FIBECO ELECTRIC BILL\\nTOTAL AMOUNT DUE: P 2,450.50...';
```

**Proposed refactoring:**

```typescript
export class ReceiptProcessingPipeline {
  constructor(private ocrEngine: IOCREngine) {}

  async processReceiptPhoto(rawUri: string, simulatedOcrText?: string): Promise<...> {
    // 1. Optimize & compress
    // 2. Run real OCR (or use simulatedOcrText for dev/testing)
    const ocrText = simulatedOcrText ?? await this.ocrEngine.extractText(optimizedUri);
    // 3. Rule engine → Gemini fallback → fingerprint → duplicate check
    // (same as existing)
  }
}
```

**Constructor injection preserves testability:**
- Production: `new ReceiptProcessingPipeline(new ExpoVisionOCREngine())`
- Tests: `new ReceiptProcessingPipeline(new MockOCREngine('FIBECO...'))`

---

## Architecture Rules

1. `IOCREngine` is an **infrastructure interface**. The domain/application layer must never import a concrete OCR implementation.
2. `ReceiptProcessingPipeline` receives `IOCREngine` via constructor injection — no static singletons, no direct instantiation of adapters.
3. The `simulatedOcrText` parameter is retained for backward compatibility with `ProcessScanPresetUseCase` (dev utility).
4. When OCR returns `''` (empty string), the pipeline passes `''` to `RuleEngine.processRawText()` which returns `null`, which falls through to `GeminiAIProvider.extractReceiptData('')` which returns `fallbackManualData()`. This means the Review modal opens with all fields empty — user fills manually. This is correct and acceptable.
5. Do not add OCR result caching in this phase. Caching is a Phase 8 optimization concern.
6. `useScanPipelineMutation.scanPresetMutation` is retained but should be rendered only in `__DEV__` mode going forward.

---

## Acceptance Criteria

- [ ] `IOCREngine` interface exists at `src/infrastructure/ocr/IOCREngine.ts`.
- [ ] `ExpoVisionOCREngine` adapter implements `IOCREngine`.
- [ ] `ReceiptProcessingPipeline` accepts `IOCREngine` via constructor.
- [ ] OCR stub (hardcoded text) is removed from `ReceiptProcessingPipeline`.
- [ ] `useCameraCapturePipeline` hook observes `capturedUri` and triggers pipeline automatically.
- [ ] After pipeline completes, `ReceiptReviewModal` opens with pre-filled parsed fields.
- [ ] Duplicate warning banner renders when `isDuplicate = true`.
- [ ] Processing spinner renders on `ScanScreen` while pipeline runs.
- [ ] OCR failure → pipeline falls through gracefully → review modal opens with empty fields.
- [ ] `npm run typecheck` passes with 0 errors.
- [ ] All existing tests pass (`npm test`).

---

## Manual Test Plan

1. Capture a FIBECO electric bill receipt.
2. Verify spinner appears during processing.
3. Verify Review modal opens with:
   - Merchant: "FIBECO" (or equivalent)
   - Amount: numeric value (e.g., 1840.00)
   - Reference Number: populated
   - Due Date: populated if present on receipt
4. Capture a receipt with no known template — verify Gemini fallback is attempted.
5. Capture a plain white paper (no text) — verify review modal opens with all fields empty (no crash).
6. Capture the same receipt twice — verify duplicate warning banner appears.
7. Import a PLDT bill from gallery — verify same pipeline flow works.

---

## Automated Test Requirements

```typescript
// src/features/scanner/services/ReceiptProcessingPipeline.test.ts (extend existing)
// - Test with MockOCREngine returning FIBECO text → verify merchant = 'FIBECO'
// - Test with MockOCREngine returning '' → verify parsedVia = 'MANUAL', merchant = null
// - Test duplicate detection: same fingerprint → isDuplicate = true

// src/infrastructure/ocr/ExpoVisionOCREngine.test.ts
// - Mock ML Kit or Gemini Vision API
// - Test: valid image URI → returns non-empty string
// - Test: invalid URI → returns ''
```

---

## Exit Criteria

Phase 2 is complete when:

1. Scanning a real receipt populates the Review modal with real extracted data.
2. `IOCREngine` interface and `ExpoVisionOCREngine` adapter exist and are tested.
3. The OCR hardcoded stub is removed from `ReceiptProcessingPipeline`.
4. `npm run typecheck` passes with 0 errors.
5. `npm test` passes (all 26+ tests).
6. All acceptance criteria above are checked.
