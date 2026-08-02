import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import TestRenderer, { act as testAct } from 'react-test-renderer';
import { useDashboardQuery } from './useDashboardQuery';
import { useQuery } from '@tanstack/react-query';

vi.mock('../../auth/hooks/useAuth', () => ({
  useAuth: vi.fn((selector) => selector({ user: { id: 'usr_test_1' } })),
}));

vi.mock('../composition/DashboardContainer', () => ({
  dashboardContainer: {
    dashboardAggregator: {
      getSnapshot: vi.fn(),
    },
  },
}));

const mockSnapshot = {
  recentReceipts: [],
  heroSpending: { totalSpendingThisMonth: 1840 },
};

vi.mock('@tanstack/react-query', () => ({
  useQuery: vi.fn(({ queryKey, queryFn, staleTime }) => {
    return {
      data: mockSnapshot,
      isLoading: false,
      refetch: vi.fn(),
      queryKey,
      staleTime,
    };
  }),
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

describe('useDashboardQuery Unit Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('configures useDashboardQuery with staleTime = 0', () => {
    renderHook(() => useDashboardQuery());
    expect(useQuery).toHaveBeenCalledWith(
      expect.objectContaining({
        staleTime: 0,
      })
    );
  });
});
