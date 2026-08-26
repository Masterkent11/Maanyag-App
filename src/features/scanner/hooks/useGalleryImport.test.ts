import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import TestRenderer, { act as testAct } from 'react-test-renderer';
import { useGalleryImport } from './useGalleryImport';
import * as ImagePicker from 'expo-image-picker';

vi.mock('expo-image-picker', () => ({
  requestMediaLibraryPermissionsAsync: vi.fn(),
  launchImageLibraryAsync: vi.fn(),
  PermissionStatus: {
    GRANTED: 'granted',
    DENIED: 'denied',
    UNDETERMINED: 'undetermined',
  },
}));

vi.mock('../../../core/logger', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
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

describe('useGalleryImport', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns null if media library permission is denied', async () => {
    vi.mocked(ImagePicker.requestMediaLibraryPermissionsAsync).mockResolvedValue({
      granted: false,
      status: ImagePicker.PermissionStatus.DENIED,
      expires: 'never',
      canAskAgain: true,
    });

    const hook = renderHook(() => useGalleryImport());

    let uri: string | null = null;
    await hook.act(async () => {
      uri = await hook.current.importFromGallery();
    });

    expect(uri).toBeNull();
    expect(ImagePicker.launchImageLibraryAsync).not.toHaveBeenCalled();
  });

  it('returns null if gallery selection is cancelled', async () => {
    vi.mocked(ImagePicker.requestMediaLibraryPermissionsAsync).mockResolvedValue({
      granted: true,
      status: ImagePicker.PermissionStatus.GRANTED,
      expires: 'never',
      canAskAgain: true,
    });
    vi.mocked(ImagePicker.launchImageLibraryAsync).mockResolvedValue({
      canceled: true,
      assets: null,
    });

    const hook = renderHook(() => useGalleryImport());

    let uri: string | null = null;
    await hook.act(async () => {
      uri = await hook.current.importFromGallery();
    });

    expect(uri).toBeNull();
  });

  it('returns valid image URI when an image is selected', async () => {
    vi.mocked(ImagePicker.requestMediaLibraryPermissionsAsync).mockResolvedValue({
      granted: true,
      status: ImagePicker.PermissionStatus.GRANTED,
      expires: 'never',
      canAskAgain: true,
    });
    vi.mocked(ImagePicker.launchImageLibraryAsync).mockResolvedValue({
      canceled: false,
      assets: [
        {
          uri: 'file://path/to/gallery/image.jpg',
          width: 800,
          height: 600,
        },
      ],
    });

    const hook = renderHook(() => useGalleryImport());

    let uri: string | null = null;
    await hook.act(async () => {
      uri = await hook.current.importFromGallery();
    });

    expect(uri).toBe('file://path/to/gallery/image.jpg');
  });
});
