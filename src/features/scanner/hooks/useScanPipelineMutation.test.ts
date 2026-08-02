import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('expo', () => ({
  requireNativeModule: vi.fn().mockReturnValue({}),
  requireOptionalNativeModule: vi.fn().mockReturnValue({}),
}));
vi.mock('expo-modules-core', () => ({}));
vi.mock('expo-sqlite', () => ({}));
vi.mock('expo-notifications', () => ({}));
vi.mock('../services/ReceiptProcessingPipeline');

import React from 'react';
import TestRenderer, { act as testAct } from 'react-test-renderer';
import { useScanPipelineMutation } from './useScanPipelineMutation';
import { useQueryClient } from '@tanstack/react-query';

vi.mock('@tanstack/react-query', () => ({
  useQueryClient: vi.fn(),
  useMutation: vi.fn(({ onSuccess }) => ({
    mutate: vi.fn((args) => {
      if (onSuccess) onSuccess();
    }),
    mutateAsync: vi.fn(async (args) => {
      if (onSuccess) onSuccess();
    }),
    isPending: false,
  })),
}));

vi.mock('../usecases/ProcessScanPresetUseCase', () => ({
  ProcessScanPresetUseCase: { execute: vi.fn() },
}));

vi.mock('../usecases/ConfirmAndSaveReceiptUseCase', () => ({
  ConfirmAndSaveReceiptUseCase: { execute: vi.fn() },
}));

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

describe('useScanPipelineMutation Unit Tests', () => {
  const mockQueryClient = {
    invalidateQueries: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useQueryClient).mockReturnValue(mockQueryClient as any);
  });

  it('invalidates receipts, expenses, dashboard-metrics, and dashboard-snapshot on confirmSaveMutation success', () => {
    const hook = renderHook(() => useScanPipelineMutation());
    hook.current.confirmSaveMutation.mutate({} as any);

    expect(mockQueryClient.invalidateQueries).toHaveBeenCalledWith({ queryKey: ['receipts'] });
    expect(mockQueryClient.invalidateQueries).toHaveBeenCalledWith({ queryKey: ['expenses'] });
    expect(mockQueryClient.invalidateQueries).toHaveBeenCalledWith({ queryKey: ['dashboard-metrics'] });
    expect(mockQueryClient.invalidateQueries).toHaveBeenCalledWith({ queryKey: ['dashboard-snapshot'] });
  });
});
