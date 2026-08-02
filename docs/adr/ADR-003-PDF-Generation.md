# ADR-003 — PDF Generation Approach

**Date:** 2026-08-03  
**Status:** ACCEPTED  
**Deciders:** Principal Software Architect  
**Category:** Infrastructure

---

## Context

Maanyag requires the ability to generate a structured receipt PDF for every confirmed scan. The PDF must be stored locally and later uploaded to Cloudinary. The generated PDF serves as a legal-quality digital archive of the physical receipt.

## Decision Drivers

- Must work in Expo managed workflow (no bare workflow).
- Must not require a server (client-side generation only).
- Must support complex layouts with currency formatting, brand colors, and OCR text display.
- PDF must be storable in `expo-file-system` `documentDirectory`.
- Generation must be synchronous enough to complete before the confirmation action in the UI.

## Options Considered

### Option A: `react-native-html-to-pdf`
Converts HTML to PDF natively.

**Pros:** Simple API, HTML template.  
**Cons:** Known issues with Expo managed workflow. Not maintained for Expo SDK 50+. Requires bare workflow or custom native build.

### Option B: `expo-print` (`Print.printToFileAsync`) ✅ CHOSEN
Built-in Expo printing API. Converts HTML to PDF and saves to device.

**Pros:** Official Expo SDK. Managed workflow compatible. HTML template approach. Saves to device file system directly. Available in Expo SDK 57.  
**Cons:** Output directory is temp cache by default — must be moved to `documentDirectory`.

### Option C: Server-side PDF generation (Supabase Edge Function)
Send receipt data to a server function that generates and returns a PDF.

**Pros:** High-quality rendering, reusable templates.  
**Cons:** Requires network. Violates offline-first. Increases infrastructure complexity.

### Option D: `react-native-pdf-lib` or `jspdf`
JavaScript PDF libraries.

**Pros:** No native dependencies.  
**Cons:** Limited layout capabilities compared to HTML/CSS. Difficult to style professionally.

## Decision

**Option B** (`expo-print`) is chosen. It is the most compatible approach for Expo managed workflow and allows rich HTML/CSS-based templates.

## File Lifecycle

```
expo-print generates temp file → FileSystem.moveAsync() → documentDirectory/{filename}.pdf
```

The temp file is always cleaned up. The final file is in `documentDirectory` which persists across app restarts.

## Naming Convention

```
{MERCHANT_SLUG}_{YYYY-MM-DD}_{REF_SLUG}.pdf

- MERCHANT_SLUG: uppercase, spaces→underscore, max 20 chars, sanitized
- DATE: from parsedData.date or today
- REF_SLUG: first 8 chars of referenceNumber, or 'NREF'
```

## Failure Policy

PDF generation failure is a **non-fatal error**. The app proceeds with `pdfPath: null`. The receipt is saved, the expense is created, and sync is queued. Only the PDF-specific cloud upload item is omitted from the sync queue.

## Consequences

- `expo-print` is used for PDF generation.
- `expo-file-system` is used for file management.
- `ReceiptPDFGenerator` is a domain service — no imports from repositories or UI.
- PDF generation failure must be caught and logged, never thrown to the user.
- `pdfCloudinaryUrl` is a nullable field added to the `Receipt` domain entity.
