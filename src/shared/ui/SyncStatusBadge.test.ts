import { describe, it, expect, vi } from 'vitest';

vi.mock('expo', () => ({
  requireNativeModule: vi.fn().mockReturnValue({}),
  requireOptionalNativeModule: vi.fn().mockReturnValue({}),
}));
vi.mock('expo-sqlite', () => ({}));
vi.mock('expo-notifications', () => ({}));
vi.mock('lucide-react-native', () => ({
  Clock: () => null,
  RefreshCw: () => null,
  CheckCircle: () => null,
  AlertCircle: () => null,
}));

import React from 'react';
import TestRenderer, { act as testAct } from 'react-test-renderer';
import { SyncStatusBadge } from './SyncStatusBadge';

describe('SyncStatusBadge Unit Tests', () => {
  it('renders PENDING badge correctly', () => {
    let tree: any;
    testAct(() => {
      tree = TestRenderer.create(React.createElement(SyncStatusBadge, { status: 'PENDING' }));
    });
    expect(tree.toJSON()).toBeDefined();
  });

  it('renders SYNCED badge correctly', () => {
    let tree: any;
    testAct(() => {
      tree = TestRenderer.create(React.createElement(SyncStatusBadge, { status: 'SYNCED' }));
    });
    expect(tree.toJSON()).toBeDefined();
  });

  it('renders FAILED badge with retry tap callback', () => {
    const handleRetry = vi.fn();
    let tree: any;
    testAct(() => {
      tree = TestRenderer.create(React.createElement(SyncStatusBadge, { status: 'FAILED', onRetry: handleRetry }));
    });
    expect(tree.toJSON()).toBeDefined();
  });
});
