import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('expo', () => ({
  requireNativeModule: vi.fn().mockReturnValue({}),
  requireOptionalNativeModule: vi.fn().mockReturnValue({}),
}));
vi.mock('expo-sqlite', () => ({}));
vi.mock('expo-notifications', () => ({}));
import { SyncWorker } from './SyncWorker';
import { SyncQueue } from './SyncQueue';
import { supabase } from '../../infrastructure/supabase/client';

vi.mock('../../infrastructure/supabase/client', () => ({
  supabase: {
    from: vi.fn().mockReturnValue({
      upsert: vi.fn().mockResolvedValue({ error: null }),
      delete: vi.fn().mockReturnValue({
        eq: vi.fn().mockResolvedValue({ error: null }),
      }),
      select: vi.fn().mockReturnValue({
        eq: vi.fn().mockResolvedValue({ data: [] }),
      }),
    }),
  },
}));

vi.mock('./SyncQueue', () => ({
  SyncQueue: {
    getNextBatch: vi.fn(),
    markStatus: vi.fn().mockResolvedValue(undefined),
    remove: vi.fn().mockResolvedValue(undefined),
  },
}));

describe('SyncEngine & SyncWorker Unit Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('processes queued items cleanly by upserting to Supabase', async () => {
    (SyncQueue.getNextBatch as any).mockResolvedValueOnce([
      {
        id: 'sync_1',
        entityType: 'expense',
        entityId: 'exp_1',
        action: 'INSERT',
        payload: JSON.stringify({
          id: 'exp_1',
          userId: 'usr_1',
          title: 'Electricity',
          amount: 1840.0,
          category: 'Electricity',
          date: '2026-08-01',
        }),
        attempts: 0,
        status: 'QUEUED',
        createdAt: '2026-08-01T00:00:00Z',
        updatedAt: '2026-08-01T00:00:00Z',
      },
    ]);

    await SyncWorker.processQueue();

    expect(SyncQueue.markStatus).toHaveBeenCalledWith('sync_1', 'SYNCING');
    expect(supabase.from).toHaveBeenCalledWith('expenses');
    expect(SyncQueue.remove).toHaveBeenCalledWith('sync_1');
  });

  it('pullDownSync logs and fetches remote user records', async () => {
    await expect(SyncWorker.pullDownSync('usr_1')).resolves.not.toThrow();
    expect(supabase.from).toHaveBeenCalledWith('expenses');
  });

  it('calculates exponential backoff delay correctly', () => {
    expect(SyncWorker.getBackoffDelay(0)).toBe(1000);
    expect(SyncWorker.getBackoffDelay(1)).toBe(2000);
    expect(SyncWorker.getBackoffDelay(2)).toBe(4000);
    expect(SyncWorker.getBackoffDelay(3)).toBe(8000);
    expect(SyncWorker.getBackoffDelay(4)).toBe(16000);
    expect(SyncWorker.getBackoffDelay(5)).toBe(30000);
  });

  it('marks items with 5 attempts as ARCHIVED when sync fails', async () => {
    (SyncQueue.getNextBatch as any).mockResolvedValueOnce([
      {
        id: 'sync_fail_5',
        entityType: 'expense',
        entityId: 'exp_5',
        action: 'INSERT',
        payload: JSON.stringify({ id: 'exp_5' }),
        attempts: 4,
        status: 'QUEUED',
      },
    ]);

    (supabase.from as any).mockReturnValueOnce({
      upsert: vi.fn().mockResolvedValue({ error: { message: 'Network Timeout' } }),
    });

    await SyncWorker.processQueue();

    expect(SyncQueue.markStatus).toHaveBeenCalledWith('sync_fail_5', 'ARCHIVED', 'Network Timeout');
  });
});
