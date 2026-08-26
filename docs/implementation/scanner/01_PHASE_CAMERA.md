# 01 — Phase 1: Camera Layer

**Phase Status:** NOT STARTED  
**Depends On:** None (this is Phase 1)  
**Blocks:** Phase 2 (Processing Pipeline)

---

## Objective

Replace the current `CameraViewport` placeholder with a fully functional, production-quality camera experience. The user must be able to capture a receipt photo, import one from the gallery, control flash, zoom, and retake. No OCR, no saving, no PDF generation.

---

## Scope

| In Scope | Out of Scope |
|---|---|
| Live camera preview via `expo-camera` | OCR text extraction |
| Permission request & denial UX | AI parsing |
| Tap-to-focus | PDF generation |
| Pinch-to-zoom | SQLite persistence |
| Flash toggle (off / on / auto) | Cloudinary upload |
| Capture via `takePictureAsync` | Sync queue |
| Gallery import via `expo-image-picker` | Review modal trigger |
| Retake / cancel flow | Any downstream feature |
| Camera overlay UI (corners, scan line, hint) | |

---

## Files Allowed To Modify

| File | Change Type |
|---|---|
| `src/features/scanner/components/CameraViewport.tsx` | Full replacement |
| `src/features/scanner/store/scanner.store.ts` | Add `capturedUri` state field |
| `src/features/scanner/styles/scanner.styles.ts` | Add camera-specific styles |
| `src/app/(tabs)/scan.tsx` | Pass captured URI to pipeline trigger |

---

## Files NOT Allowed To Modify

| File | Reason |
|---|---|
| `src/features/scanner/hooks/useScanPipelineMutation.ts` | Phase 2 |
| `src/features/scanner/services/ReceiptProcessingPipeline.ts` | Phase 2 |
| `src/features/scanner/services/ImageOptimizer.ts` | Phase 2 |
| `src/features/scanner/components/ReceiptReviewModal.tsx` | Phase 2 |
| `src/core/permissions/index.ts` | Read only — use existing `PermissionsManager` |
| Any repository file | Not in scope |
| Any use case file | Not in scope |

---

## Existing Components To Reuse

| Component | How Used |
|---|---|
| `PermissionsManager.requestCameraPermission()` | Call on mount; block camera if denied |
| `PermissionsManager.checkPermissions()` | Check existing permission before requesting |
| `scannerStyles` | Extend for camera-specific styles |
| `labels.scanner.*` | Use existing label keys; add new ones to `labels.ts` if needed |
| `colors.*` | Use design tokens for overlay colors |
| `useAppTheme()` | For dark/light mode overlay tinting |

---

## New Components Required

### `CameraViewport.tsx` (full replacement)

```
Props: none (self-contained with store)
State: flashMode ('off'|'on'|'auto'), zoom (0–1), isFocusing (bool)
Camera Ref: useRef<CameraView>
```

**Layout Structure:**
```
<SafeAreaView>
  ├── <CameraView ref={cameraRef} style={fill} flash={flashMode} zoom={zoom}>
  │     ├── GestureDetector (pinch → zoom)
  │     └── TapGestureHandler (tap → focus)
  ├── Scan Overlay
  │     ├── Four corner brackets (TL, TR, BL, BR)
  │     ├── Animated scan line (Reanimated)
  │     └── Frame guide text
  ├── Top Controls Bar
  │     └── Flash toggle button (3-state)
  ├── Bottom Controls Bar
  │     ├── Gallery import button
  │     ├── Capture button (primary)
  │     └── Retake / flip camera button
  └── Permission Denial State (if not granted)
        ├── Lock icon
        ├── "Camera access required" message
        └── "Open Settings" CTA button
</SafeAreaView>
```

### `useCameraPermission.ts` (new hook)

```typescript
// src/features/scanner/hooks/useCameraPermission.ts
// Returns: { hasPermission: boolean | null, requestPermission: () => Promise<void> }
// Uses: PermissionsManager.requestCameraPermission()
// On mount: checks existing permission, updates state
```

### `useGalleryImport.ts` (new hook)

```typescript
// src/features/scanner/hooks/useGalleryImport.ts
// Returns: { importFromGallery: () => Promise<string | null> }
// Uses: expo-image-picker ImagePicker.launchImageLibraryAsync()
// Returns: local file:// URI or null if cancelled
```

---

## Architecture Rules

1. `CameraViewport` MUST remain a **presentation component**. It dispatches capture events; it does not orchestrate OCR or saving.
2. When capture succeeds, the component calls `scannerStore.setCapturedUri(uri)` only. The parent (`ScanScreen`) or a hook observes this and triggers `ProcessScanPresetUseCase` (existing dev utility) or `ReceiptProcessingPipeline` (Phase 2).
3. `CameraViewport` MUST handle the case where `expo-camera` is unavailable (web / simulator) gracefully — show a file picker fallback UI.
4. Flash and zoom are **local component state** — they are not stored in `scanner.store.ts`.
5. All camera gestures use `react-native-gesture-handler` and `react-native-reanimated` (already installed).
6. Do NOT use `expo-barcode-scanner` or any scanner library. Only `expo-camera`.
7. Gallery import uses `expo-image-picker` (must be added as a dependency if not present — check `package.json` first).

---

## scanner.store.ts Additions

Add to `ScannerState`:

```typescript
capturedUri: string | null;
setCapturedUri: (uri: string | null) => void;
```

This field is reset to `null` after `ReceiptProcessingPipeline` consumes it in Phase 2.

---

## Acceptance Criteria

- [ ] Live camera preview renders on physical device.
- [ ] Camera permission is requested on first entry.
- [ ] Permission denial shows a non-crashing UI with a "Open Settings" button.
- [ ] Flash toggles correctly between off → on → auto.
- [ ] Pinch gesture controls zoom between 0 and 1.
- [ ] Tap on viewport triggers focus animation.
- [ ] Capture button calls `camera.takePictureAsync()` and stores `capturedUri` in store.
- [ ] Gallery import opens the system image picker and stores the selected URI.
- [ ] Retake clears `capturedUri` and resets to live preview.
- [ ] On simulator: a file picker fallback renders instead of live preview (no crash).
- [ ] TypeScript: `npm run typecheck` passes with 0 errors.

---

## Manual Test Plan

1. Launch app on physical iOS/Android device.
2. Navigate to Scan tab.
3. Verify permission modal appears on first launch.
4. Deny permission → verify denial UI with "Open Settings" link.
5. Grant permission → verify live camera preview appears.
6. Toggle flash through 3 states — verify icon changes.
7. Pinch to zoom in and out — verify smooth zoom.
8. Tap on receipt — verify focus reticle animates.
9. Tap capture button — verify `capturedUri` is set in store (log to console).
10. Tap gallery import — verify system picker opens; select image; verify URI stored.
11. After capture, tap retake — verify preview resets.
12. Run on iOS Simulator — verify fallback UI renders without crash.

---

## Automated Test Requirements

```typescript
// src/features/scanner/hooks/useCameraPermission.test.ts
// - Mock PermissionsManager; test hasPermission states
// - Test: granted → hasPermission = true
// - Test: denied → hasPermission = false
// - Test: request() called when permission = null on mount

// src/features/scanner/hooks/useGalleryImport.test.ts
// - Mock expo-image-picker
// - Test: cancelled → returns null
// - Test: selected image → returns valid URI string
```

---

## Exit Criteria

Phase 1 is complete when:

1. `CameraViewport.tsx` renders a live preview on physical device.
2. `useCameraPermission` hook is tested with 2+ passing unit tests.
3. `useGalleryImport` hook is tested with 2+ passing unit tests.
4. `npm run typecheck` passes with 0 errors.
5. All acceptance criteria above are checked.
6. The current `ScanPresetsControl` (dev utility) remains accessible but is NOT triggered by Phase 1.
