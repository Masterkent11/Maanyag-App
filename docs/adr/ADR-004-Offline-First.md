# ADR-004 — Offline-First Architecture

**Date:** 2026-08-03  
**Status:** ACCEPTED  
**Deciders:** Principal Software Architect  
**Category:** Architecture

---

## Context

Maanyag serves users in rural Philippine provinces where internet connectivity is intermittent. Users may scan and save receipts in areas with no signal. The application must function fully without network access and synchronize when connectivity is restored.

This decision defines the offline-first contract for the scanner feature, extending the existing offline-first posture of the broader application (SQLite + SyncQueue).

## Decision Drivers

- Receipt scanning and saving MUST work without network.
- Users must not lose data if the app is closed before syncing.
- Sync must be automatic and transparent to the user.
- Conflict resolution must be defined and documented.
- The sync mechanism must not introduce new infrastructure (reuse `SyncQueue` + `SyncWorker`).

## Architecture: Local Source of Truth

SQLite is the **single source of truth** for all business data. Supabase and Cloudinary are **mirrors** of local data, not primary stores.

```
User Action → SQLite (immediate) → SyncQueue (deferred) → Cloud (eventual)
                    ↑                                            ↓
                    └────── SyncWorker (pull-down) ─────────────┘
```

## What Works Offline

| Feature | Offline? | Notes |
|---|---|---|
| Camera capture | ✅ Yes | No network needed |
| Image optimization | ✅ Yes | Local processing |
| OCR (ML Kit) | ✅ Yes | On-device model |
| Rule engine parsing | ✅ Yes | Local regex |
| Gemini AI parsing | ❌ No | Skipped; review modal opens with manual entry |
| PDF generation | ✅ Yes | Local expo-print |
| SQLite persistence | ✅ Yes | Local database |
| Dashboard refresh | ✅ Yes | Reads from SQLite |
| Cloudinary upload | ❌ No | Queued for when online |
| Supabase sync | ❌ No | Queued for when online |
| Notification scheduling | ✅ Yes | Local expo-notifications |

## SyncQueue Entity Types for Scanner

The `SyncQueue` `entityType` field handles the following scanner-related items:

| entityType | action | Description |
|---|---|---|
| `receipt` | `INSERT` | New receipt metadata → Supabase upsert |
| `expense` | `INSERT` | New expense record → Supabase upsert |
| `receipt` | `UPLOAD_IMAGE` | WebP file → Cloudinary upload |
| `receipt` | `UPLOAD_PDF` | PDF file → Cloudinary upload |

## Conflict Resolution Policy: Last-Write-Wins (Local)

**Version:** 1.0 (single-device only)

Since Maanyag currently operates in single-device mode:

1. Local data always wins when upserting to Supabase.
2. Pull-down sync only occurs on explicit user action or app startup (not in scanner flow).
3. Duplicate detection is based on SHA256 fingerprint (merchant + amount + ref + date) — not timestamps.

**Future:** When multi-device sync is introduced, a vector clock or server-assigned sequence number will be used.

## Retry Strategy

| Attempt | Delay |
|---|---|
| 1 | 1 second |
| 2 | 2 seconds |
| 3 | 4 seconds |
| 4 | 8 seconds |
| 5 | 16 seconds |
| > 5 | PERMANENTLY FAILED (manual retry only) |

## Network Status Trigger

The `SyncWorker` is triggered by:
1. App coming to foreground (`AppState: active`).
2. Network connectivity restored (`useNetworkStatus` hook).

Background periodic sync (every N minutes) is a future enhancement requiring `expo-background-fetch`, which has limitations in Expo managed workflow.

## Consequences

- `ConfirmAndSaveReceiptUseCase` completes its SQLite transaction and enqueues sync items before returning to the UI.
- UI shows PENDING/QUEUED sync status immediately after save.
- No UI action is required from the user to trigger sync.
- Gemini AI is an online-only enhancement — its absence does not break the save flow.
- The architecture is ready for multi-device sync by adding a `deviceId` field to the sync payload.
