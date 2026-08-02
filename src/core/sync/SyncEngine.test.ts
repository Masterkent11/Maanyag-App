import { describe, it, expect, vi, beforeEach } from 'vitest';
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
});
