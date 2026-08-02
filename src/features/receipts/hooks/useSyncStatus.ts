import { useState, useEffect, useCallback } from 'react';
import { SyncItem } from '../../../core/sync/SyncQueue';
import { ISyncRepository } from '../../../core/sync/repositories/ISyncRepository';
import { SQLiteSyncRepository } from '../../../core/sync/repositories/SQLiteSyncRepository';
import { RetrySyncItemUseCase } from '../../../core/sync/usecases/RetrySyncItemUseCase';

export interface UseSyncStatusResult {
  syncStatus: SyncItem['status'] | 'SYNCED' | null;
  attempts: number;
  lastError?: string | null;
  retry: () => Promise<void>;
}

const defaultSyncRepo: ISyncRepository = new SQLiteSyncRepository();
const defaultRetryUseCase = new RetrySyncItemUseCase(defaultSyncRepo);

export function useSyncStatus(
  receiptId: string,
  syncRepo: ISyncRepository = defaultSyncRepo,
  retryUseCase: RetrySyncItemUseCase = defaultRetryUseCase
): UseSyncStatusResult {
  const [syncStatus, setSyncStatus] = useState<SyncItem['status'] | 'SYNCED' | null>(null);
  const [attempts, setAttempts] = useState<number>(0);
  const [lastError, setLastError] = useState<string | null>(null);

  const fetchStatus = useCallback(async () => {
    if (!receiptId) return;
    const item = await syncRepo.getSyncStatus(receiptId);
    if (!item) {
      setSyncStatus('SYNCED');
      setAttempts(0);
      setLastError(null);
    } else {
      setSyncStatus(item.status);
      setAttempts(item.attempts || 0);
      setLastError(item.lastError || null);
    }
  }, [receiptId, syncRepo]);

  const retry = useCallback(async () => {
    if (!receiptId) return;
    await retryUseCase.execute(receiptId);
    setSyncStatus('QUEUED');
    setAttempts(0);
    setLastError(null);
  }, [receiptId, retryUseCase]);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  useEffect(() => {
    // Poll ONLY while status is active ('QUEUED' or 'SYNCING')
    const shouldPoll = syncStatus === 'QUEUED' || syncStatus === 'SYNCING';
    if (!shouldPoll) return;

    const interval = setInterval(() => {
      fetchStatus();
    }, 3000);

    return () => clearInterval(interval);
  }, [syncStatus, fetchStatus]);

  return {
    syncStatus,
    attempts,
    lastError,
    retry,
  };
}
