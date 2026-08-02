# SYNC ENGINE ARCHITECTURE: Maanyag

## Overview
Maanyag operates **offline-first**. Local operations are committed immediately to Expo SQLite. The Sync Engine runs background workers to push changes to Supabase when network connectivity is available.

---

## State Machine Architecture

```
State Flow:
[ PENDING ] ──> [ QUEUED ] ──> [ SYNCING ] ──> [ SYNCED ]
                   ▲                │
                   │                ▼
                   └─── [ RETRY ] <─── [ FAILED ] ──> [ ARCHIVED (Max Retries Exceeded) ]
```

### State Definitions
- **PENDING**: Mutation written locally to SQLite, awaiting sync queue registration.
- **QUEUED**: Enqueued in `sync_queue` table with payload ready for network transport.
- **SYNCING**: Worker actively attempting HTTP / Supabase API request.
- **SYNCED**: Payload successfully acknowledged by Supabase. Record updated locally.
- **FAILED**: Network error, rate limit, or server issue occurred. Schedule exponential backoff retry.
- **RETRY**: Waiting for retry timer or network reconnection event.
- **ARCHIVED**: Max retries (5 attempts) exceeded or non-recoverable error (e.g. schema violation). Requires user review or manual retry.

---

## Conflict Resolution Strategy

1. **Client-Wins Default for User Edits**: Local updates take precedence for user-edited expenses and receipts.
2. **Server Timestamp Check**: Compare `updated_at` fields. If server version is newer and local record has no unqueued mutations, update local SQLite.
3. **Receipt Storage**: Binary WebP receipt images uploaded via Supabase Storage API before DB insertion.

---

## Exponential Backoff Algorithm

```typescript
function getNextRetryDelay(attempts: number): number {
  const baseDelayMs = 1000; // 1 second
  const maxDelayMs = 5 * 60 * 1000; // 5 minutes
  const exponentialFactor = Math.pow(2, attempts);
  const jitter = Math.random() * 1000; // Random jitter up to 1s
  
  return Math.min(baseDelayMs * exponentialFactor + jitter, maxDelayMs);
}
```
