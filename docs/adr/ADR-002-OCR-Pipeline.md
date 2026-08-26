# ADR-002 — OCR Pipeline Strategy

**Date:** 2026-08-03  
**Status:** ACCEPTED  
**Deciders:** Principal Software Architect  
**Category:** Infrastructure

---

## Context

The current `ReceiptProcessingPipeline` has a hardcoded OCR stub (line 33) that simulates text extraction. A real OCR engine must be selected for Phase 2.

The pipeline already has a two-tier fallback: `RuleEngine` (regex templates) → `GeminiAIProvider` (AI parsing). OCR is the preceding step: convert image to raw text before any parsing occurs.

## Decision Drivers

- Must work offline (on-device preferred).
- Must support both iOS and Android.
- Must integrate with Expo managed workflow (no bare workflow or custom native modules beyond what's supported).
- Accuracy on printed thermal receipts must be acceptable for Philippine utility bills (FIBECO, BWDP, PLDT, GCash).
- Implementation must be swappable (behind `IOCREngine` interface).

## Options Considered

### Option A: `react-native-tesseract-ocr`
Offline, open-source, Expo-compatible with some configuration.

**Pros:** Fully offline, no cost per call.  
**Cons:** Lower accuracy on low-quality thermal receipts. Requires additional training data for Filipino utility bill formats.

### Option B: Google ML Kit Text Recognition (`@react-native-ml-kit/text-recognition`) ✅ CHOSEN
On-device ML Kit. High accuracy. Works offline. Android and iOS native.

**Pros:** State-of-the-art accuracy on printed receipts. Fully offline. Free. Supports both iOS and Android.  
**Cons:** Requires native module setup. Not pure JavaScript. Must verify Expo managed workflow compatibility.

### Option C: Gemini Vision (send base64 image to Gemini)
Use `GeminiAIProvider` with vision input instead of text input.

**Pros:** Highest accuracy. No additional native module.  
**Cons:** Requires internet. Doubles Gemini API cost. Conflicts with offline-first principle. If Gemini is down, OCR also fails.

### Option D: Two-Stage (ML Kit primary, Gemini Vision fallback)
Use ML Kit for offline OCR. Fall through to Gemini Vision if ML Kit confidence is low.

**Pros:** Best of both worlds.  
**Cons:** More complex to implement. Deferred to future optimization phase.

## Decision

**Option B** (ML Kit) for Phase 2. **Option D** (ML Kit + Gemini Vision fallback) is the target for a future optimization phase (Phase 8 or beyond).

The `IOCREngine` interface ensures this swap requires only adding a new adapter class.

## `IOCREngine` Interface Contract

```typescript
export interface IOCREngine {
  readonly name: string;
  extractText(imageUri: string): Promise<string>;
  // Returns: raw text string, or '' if extraction fails
  // Must NOT throw — always returns a string
}
```

## Consequences

- `ExpoVisionOCREngine` implements `IOCREngine` using ML Kit.
- `ReceiptProcessingPipeline` accepts `IOCREngine` via constructor — not instantiated internally.
- If ML Kit returns empty string, the pipeline falls through to Gemini text parsing.
- If both fail, the review modal opens with all fields empty — manual user entry.
- Future: `GeminiVisionOCREngine` adapter can be added without touching the pipeline.
