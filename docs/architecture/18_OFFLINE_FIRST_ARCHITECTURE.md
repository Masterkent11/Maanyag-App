# 18 — OFFLINE-FIRST ARCHITECTURE & SYNC QUEUE

## Purpose
This document defines the Offline-First Architecture, background synchronization queue, conflict resolution strategies, and local-first persistence guarantees of the Maanyag application.

## Scope
Applies to local SQLite storage, network connection monitoring, offline sync queues (`src/core/sync/`), and Supabase cloud synchronization.

## High-Level Sync Architecture Diagram

```
+-------------------------------------------------------------------+
|                        USER ACTION (UI)                           |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                 LOCAL SQLITE STORE (Immediate Write)              |
|        UI renders instantly from SQLite (0ms delay)               |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                   OFFLINE SYNC QUEUE ENGINE                       |
|   Appends operation event to local `sync_queue` SQLite table      |
+---------------------------------+---------------------------------+
                                  |
               +------------------+------------------+
               | Is Device Online?                   |
               +--------+-------------------+--------+
                        |                   |
                     YES|                   |NO
                        v                   v
+-------------------------------+   +-------------------------------+
|  PROCESS QUEUE IMMEDIATELY    |   | PAUSE QUEUE & LISTEN          |
|  - Batch post to Supabase DB  |   | - Wait for NetInfo reconnect  |
|  - Mark items synced in DB    |   | - Re-try queue on network UP  |
+-------------------------------+   +-------------------------------+
```

## Mandatory Rules for Offline-First Data Operations

1. **Local Write First Guarantee**: All create, update, and delete actions MUST write directly to local SQLite storage first. The application must NEVER wait for a network HTTP request to return before confirming data saving to the user.
2. **Sync Queue Persistence**: If a mutation occurs while offline or network sync fails, the mutation payload MUST be safely serialized and queued in the local `sync_queue` SQLite table.
3. **Deterministic Conflict Resolution (Last-Write-Wins with Timestamp Audit)**:
   - Every domain record contains `updatedAt` ISO 8601 timestamps.
   - When synchronizing local SQLite records with Supabase cloud records:
     - If Local `updatedAt` > Remote `updatedAt`: Push local update to cloud.
     - If Remote `updatedAt` > Local `updatedAt`: Overwrite local record with cloud version.

## Sync Queue Event Schema (`src/core/sync/SyncQueue.ts`)

```typescript
export interface SyncQueueItem {
  id: string; // Event UUID
  entityType: 'expense' | 'receipt' | 'budget' | 'reminder';
  action: 'INSERT' | 'UPDATE' | 'DELETE';
  payloadJson: string; // Serialized domain entity payload
  createdAt: string;
  retryCount: number;
  status: 'PENDING' | 'SYNCING' | 'FAILED';
}
```

## Network Re-connection Lifecycle
- The core network listener (`src/core/permissions/useNetworkStatus.ts`) monitors connectivity via `expo-network`.
- When connectivity transitions from `OFFLINE` to `ONLINE`, the `SyncQueueProcessor` automatically triggers queue execution in the background without interrupting UI rendering.

## Allowed
- Rendering local SQLite cached records while offline.
- Indicating sync status to users via `SyncStatusBadge.tsx` (e.g., "Synced", "Pending Sync").

## Forbidden
- ❌ **No Blocking UI for Network Sync**: Never show a full-screen loading spinner blocking user interaction while waiting for a remote API cloud write.
- ❌ **No Data Loss on Disconnect**: Never discard local modifications because the network connection dropped mid-request.

## Best Practices
- Keep background queue processing lightweight to prevent JS thread UI jank.
- Limit max retry attempts (e.g. 5 retries) before marking an item as requiring manual user retry.

## Common Mistakes
- Relying exclusively on Supabase direct network SDK calls without writing to SQLite first.
- Failing to handle app killed state while background sync items are pending.

## Enterprise Recommendations
Treat offline operation as the primary execution mode of the application, with cloud synchronization acting as a background backup and cross-device sync engine.
