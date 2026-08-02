import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('expo', () => ({
  requireNativeModule: vi.fn().mockReturnValue({}),
  requireOptionalNativeModule: vi.fn().mockReturnValue({}),
}));
vi.mock('expo-sqlite', () => ({}));
vi.mock('expo-notifications', () => ({}));
import React from 'react';
import TestRenderer, { act as testAct } from 'react-test-renderer';
import { useSyncStatus } from './useSyncStatus';

function renderHook<T>(hookFn: () => T) {
  let result!: T;
  function TestComponent() {
    result = hookFn();
    return null;
  }
  testAct(() => {
    TestRenderer.create(React.createElement(TestComponent));
  });
  return {
    get current() {
      return result;
    },
  };
}

describe('useSyncStatus Unit Tests', () => {
  const mockSyncRepo = {
    getSyncStatus: vi.fn(),
    retrySyncItem: vi.fn(),
  };

  const mockRetryUseCase = {
    execute: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('queries ISyncRepository and sets SYNCED status when no queued items exist', async () => {
    mockSyncRepo.getSyncStatus.mockResolvedValue(null);
    const hook = renderHook(() => useSyncStatus('rcpt_123', mockSyncRepo as any, mockRetryUseCase as any));

    await testAct(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });

    expect(mockSyncRepo.getSyncStatus).toHaveBeenCalledWith('rcpt_123');
    expect(hook.current.syncStatus).toBe('SYNCED');
  });

  it('executes RetrySyncItemUseCase and resets status to QUEUED on retry', async () => {
    mockSyncRepo.getSyncStatus.mockResolvedValue({
      id: 'sync_1',
      entityId: 'rcpt_123',
      status: 'FAILED',
      attempts: 5,
      lastError: 'Network Error',
    });
    mockRetryUseCase.execute.mockResolvedValue(undefined);

    const hook = renderHook(() => useSyncStatus('rcpt_123', mockSyncRepo as any, mockRetryUseCase as any));

    await testAct(async () => {
      await hook.current.retry();
    });

    expect(mockRetryUseCase.execute).toHaveBeenCalledWith('rcpt_123');
    expect(hook.current.syncStatus).toBe('QUEUED');
  });
});
