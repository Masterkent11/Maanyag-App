import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('expo', () => ({
  requireNativeModule: vi.fn().mockReturnValue({}),
  requireOptionalNativeModule: vi.fn().mockReturnValue({}),
}));
vi.mock('expo-network', () => ({
  getNetworkStateAsync: vi.fn().mockResolvedValue({
    isConnected: true,
    isInternetReachable: true,
    type: 'WIFI',
  }),
}));
vi.mock('../sync/SyncWorker', () => ({
  SyncWorker: { run: vi.fn() },
}));

import React from 'react';
import TestRenderer, { act as testAct } from 'react-test-renderer';
import { useNetworkStatus } from './useNetworkStatus';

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

describe('useNetworkStatus Unit Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns network status and isOnline boolean', async () => {
    const hook = renderHook(() => useNetworkStatus());

    await testAct(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });

    expect(hook.current.isOnline).toBe(true);
    expect(hook.current.type).toBe('WIFI');
  });
});
