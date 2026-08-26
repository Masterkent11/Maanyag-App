import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import TestRenderer, { act as testAct } from 'react-test-renderer';
import { useCameraPermission } from './useCameraPermission';
import { PermissionsManager } from '../../../core/permissions';

vi.mock('../../../core/permissions', () => ({
  PermissionsManager: {
    checkPermissions: vi.fn(),
    requestCameraPermission: vi.fn(),
  },
}));

function renderHook<T>(hookFn: () => T) {
  let result!: T;
  function TestComponent() {
    result = hookFn();
    return null;
  }
  let renderer: TestRenderer.ReactTestRenderer;
  testAct(() => {
    renderer = TestRenderer.create(React.createElement(TestComponent));
  });
  return {
    get current() {
      return result;
    },
    async act(fn: () => Promise<void> | void) {
      await testAct(async () => {
        await fn();
      });
    },
    unmount() {
      renderer.unmount();
    },
  };
}

describe('useCameraPermission', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('checks permission on mount and sets state to true when granted', async () => {
    vi.mocked(PermissionsManager.checkPermissions).mockResolvedValue({
      camera: true,
      notifications: false,
    });

    const hook = renderHook(() => useCameraPermission());

    await hook.act(async () => {
      await Promise.resolve();
    });

    expect(PermissionsManager.checkPermissions).toHaveBeenCalled();
    expect(hook.current.hasPermission).toBe(true);
  });

  it('checks permission on mount and sets state to false when denied', async () => {
    vi.mocked(PermissionsManager.checkPermissions).mockResolvedValue({
      camera: false,
      notifications: false,
    });

    const hook = renderHook(() => useCameraPermission());

    await hook.act(async () => {
      await Promise.resolve();
    });

    expect(hook.current.hasPermission).toBe(false);
  });

  it('requests camera permission when requestPermission is called', async () => {
    vi.mocked(PermissionsManager.checkPermissions).mockResolvedValue({
      camera: false,
      notifications: false,
    });
    vi.mocked(PermissionsManager.requestCameraPermission).mockResolvedValue(true);

    const hook = renderHook(() => useCameraPermission());

    await hook.act(async () => {
      await Promise.resolve();
    });

    let granted = false;
    await hook.act(async () => {
      granted = await hook.current.requestPermission();
    });

    expect(PermissionsManager.requestCameraPermission).toHaveBeenCalled();
    expect(granted).toBe(true);
    expect(hook.current.hasPermission).toBe(true);
  });
});
