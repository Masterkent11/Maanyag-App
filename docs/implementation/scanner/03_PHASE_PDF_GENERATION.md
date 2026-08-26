# 03 — Phase 3: PDF Generation

**Phase Status:** NOT STARTED  
**Depends On:** Phase 2 (requires `ParsedReceiptData` and `ScanReviewData`)  
**Blocks:** Phase 4 (Phase 4 persists the `pdfPath` field)

---

## Objective

Generate a structured, printable PDF receipt document from the confirmed review data. Store the PDF in the device's local file system. Provide a preview before saving. The PDF contains all extracted receipt fields, the raw OCR text, a receipt watermark, and a generated QR code linking to the receipt reference number.

---

## Scope

| In Scope | Out of Scope |
|---|---|
| PDF generation from confirmed review data | Cloud upload (Phase 7) |
| File naming strategy | SQLite persistence (Phase 4) |
| Local storage in DocumentDirectory | Dashboard refresh (Phase 5) |
| PDF preview screen | Sync queue (Phase 6) |
| QR code embedding | Email / share sheet integration |
| PDF metadata (title, author, date) | Multi-page PDFs |
| `pdfPath` field added to `Receipt` domain entity | |

---

## Files Allowed To Modify

| File | Change Type |
|---|---|
| `src/features/receipts/domain/Receipt.ts` | Add optional `pdfPath: string \| null` field |
| `src/features/scanner/components/ReceiptReviewModal.tsx` | Trigger PDF generation before confirm |
| `src/features/scanner/store/scanner.store.ts` | Add `pdfPath: string \| null` to `ScanReviewData` |

---

## Files NOT Allowed To Modify

| File | Reason |
|---|---|
| `src/features/scanner/services/ReceiptProcessingPipeline.ts` | Phase 2 concern |
| `src/features/scanner/validation/reviewSchema.ts` | No PDF fields in user review form |
| `src/features/scanner/hooks/useScanPipelineMutation.ts` | Extended in Phase 4 |
| Any repository file | Phase 4 concern |
| Any sync/core file | Phase 6 concern |

---

## Existing Components To Reuse

| Component | How Used |
|---|---|
| `ScanReviewData` from `scanner.store.ts` | Source data for PDF generation |
| `ReviewReceiptFormData` from `reviewSchema.ts` | User-confirmed field values for PDF content |
| `expo-file-system` | Write PDF bytes to `DocumentDirectory` |
| `colors.*` | PDF brand colors (coral, plum) |
| `labels.*` | PDF section labels and watermark text |

---

## New Components Required

### `ReceiptPDFGenerator` Service

```typescript
// src/features/scanner/services/ReceiptPDFGenerator.ts

export interface PDFGenerationInput {
  merchant: string;
  amount: number;
  date: string;
  dueDate?: string | null;
  referenceNumber?: string | null;
  category: string;
  rawOcrText: string;
  parsedVia: 'TEMPLATE_REGEX' | 'AI_GEMINI' | 'MANUAL';
  confidence: number;
}

export interface PDFGenerationResult {
  pdfPath: string;      // local file:// URI in DocumentDirectory
  fileSizeBytes: number;
  fileName: string;     // e.g. FIBECO_2026-08-03_88472910.pdf
}

export class ReceiptPDFGenerator {
  static async generate(input: PDFGenerationInput): Promise<PDFGenerationResult>;
  static buildFileName(merchant: string, date: string, ref?: string | null): string;
  static buildHTMLTemplate(input: PDFGenerationInput): string;
}
```

**Implementation approach:**
- Use `expo-print` (`Print.printToFileAsync({ html, base64: false })`)
- HTML template with inline CSS (no external fonts or CDN)
- File moved from `expo-print` temp dir → `expo-file-system` `documentDirectory`

### `PDFPreviewScreen` Component

```typescript
// src/features/scanner/components/PDFPreviewScreen.tsx
// Uses: expo-sharing (Share.shareAsync) for native PDF viewer
// Alternative: react-native-pdf (if available in Expo 57)
// Fallback: expo-web-browser to open local PDF URI

// Props:
// - pdfUri: string
// - onConfirm: () => void
// - onRetry: () => void
```

### File Naming Strategy

```
Format: {MERCHANT_SLUG}_{DATE}_{REF_SLUG}.pdf
Rules:
  - MERCHANT_SLUG: uppercase, spaces → underscore, max 20 chars
  - DATE: YYYY-MM-DD from parsedData.date or today
  - REF_SLUG: first 8 chars of referenceNumber, or 'NREF' if null
  - Sanitize: remove special chars except underscores and hyphens

Examples:
  FIBECO_2026-08-03_88472910.pdf
  PLDT_2026-08-20_10293847.pdf
  UNKNOWN_2026-08-03_NREF.pdf
```

---

## PDF Template Structure

```html
<!-- Receipt PDF HTML Template -->
<div class="receipt-container">
  <header class="receipt-header">
    <div class="brand">🧾 Maanyag</div>
    <div class="parsed-badge">{parsedVia} • {confidence}%</div>
  </header>

  <section class="merchant-block">
    <h1 class="merchant-name">{merchant}</h1>
    <div class="category-chip">{category}</div>
  </section>

  <section class="amount-block">
    <div class="label">Total Amount Due</div>
    <div class="amount">₱{amount}</div>
  </section>

  <section class="details-grid">
    <div class="detail-row">
      <span class="detail-label">Date</span>
      <span class="detail-value">{date}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Due Date</span>
      <span class="detail-value">{dueDate || 'N/A'}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Reference No.</span>
      <span class="detail-value">{referenceNumber || 'N/A'}</span>
    </div>
  </section>

  <section class="ocr-block">
    <div class="ocr-label">Raw OCR Capture</div>
    <pre class="ocr-text">{rawOcrText}</pre>
  </section>

  <footer class="receipt-footer">
    <div class="watermark">Digitized by Maanyag</div>
    <div class="timestamp">Generated: {generatedAt}</div>
  </footer>
</div>
```

---

## `Receipt` Domain Entity Addition

Add to `src/features/receipts/domain/Receipt.ts`:

```typescript
export interface Receipt {
  // ... existing fields ...
  pdfPath?: string | null;        // NEW: local file system path to generated PDF
  pdfCloudinaryUrl?: string | null; // NEW: set after Phase 7 cloud upload
}
```

Both fields are optional and nullable — no existing code breaks.

---

## `ScanReviewData` Store Addition

Add to `scanner.store.ts` `ScanReviewData` interface:

```typescript
pdfPath?: string | null;
```

Set by `ReceiptPDFGenerator.generate()` before confirmation.

---

## Architecture Rules

1. `ReceiptPDFGenerator` is a **domain service** — no direct imports from repositories, stores, or UI.
2. PDF generation happens **after user confirms** in `ReceiptReviewModal`, before `ConfirmAndSaveReceiptUseCase` is called.
3. PDF generation **must not block** the confirm action — if it fails, log the error and proceed with `pdfPath: null`. Receipt is still saved.
4. PDF is stored in `expo-file-system` `documentDirectory` — it persists across app restarts.
5. The temp file from `expo-print` is moved/renamed to the final path — do not leave temp files in the cache directory.
6. `PDFPreviewScreen` is **optional** in Phase 3. It can be a stretch goal if time permits. The primary deliverable is `ReceiptPDFGenerator.generate()`.
7. Do not use `react-native-html-to-pdf` — it has known issues in Expo managed workflow. Use `expo-print`.

---

## Acceptance Criteria

- [ ] `ReceiptPDFGenerator.generate()` produces a valid `.pdf` file in `documentDirectory`.
- [ ] File is named using the `{MERCHANT}_{DATE}_{REF}.pdf` strategy.
- [ ] PDF contains: merchant, amount, date, due date, reference number, category, raw OCR text, and Maanyag watermark.
- [ ] `pdfPath` is stored in `ScanReviewData` after generation.
- [ ] `Receipt` domain entity has nullable `pdfPath` field.
- [ ] PDF generation failure does not crash the app or block confirmation.
- [ ] `npm run typecheck` passes with 0 errors.
- [ ] `npm test` passes (all existing tests).

---

## Manual Test Plan

1. Scan a FIBECO receipt through full Phase 2 flow.
2. Confirm in review modal.
3. Open device File Manager — verify PDF exists in `DocumentDirectory`.
4. Open PDF — verify merchant, amount, date, OCR text are present.
5. Verify file name format: `FIBECO_2026-08-{DD}_{REF}.pdf`.
6. Scan a receipt with no reference number — verify `NREF` appears in filename.
7. Scan a receipt that causes PDF generation to fail (mock failure) — verify app does not crash and receipt is still confirmed.

---

## Automated Test Requirements

```typescript
// src/features/scanner/services/ReceiptPDFGenerator.test.ts
// - Test buildFileName: merchant + date + ref → correct format
// - Test buildFileName: null ref → 'NREF' in filename
// - Test buildFileName: merchant > 20 chars → truncated slug
// - Test buildHTMLTemplate: contains merchant name in output
// - Test generate(): mock expo-print + expo-file-system; verify result shape
// - Test generate(): expo-print throws → returns graceful error (no throw)
```

---

## Exit Criteria

Phase 3 is complete when:

1. `ReceiptPDFGenerator.generate()` is implemented and tested.
2. `Receipt` domain entity has nullable `pdfPath` and `pdfCloudinaryUrl` fields.
3. `ScanReviewData` has `pdfPath` field.
4. `ReceiptReviewModal.onSubmit()` calls `ReceiptPDFGenerator.generate()` before `ConfirmAndSaveReceiptUseCase`.
5. At least 4 unit tests for `ReceiptPDFGenerator`.
6. `npm run typecheck` passes with 0 errors.
7. `npm test` passes (all tests).
