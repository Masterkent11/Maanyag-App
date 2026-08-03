import { describe, it, expect, vi } from 'vitest';
import { initializeSyncTrigger } from './SyncTrigger';
import { SyncWorker } from './SyncWorker';
import { AppState } from 'react-native';

vi.mock('expo', () => ({
  requireNativeModule: vi.fn().mockReturnValue({}),
  requireOptionalNativeModule: vi.fn().mockReturnValue({}),
}));
vi.mock('./SyncWorker', () => ({
  SyncWorker: { run: vi.fn() },
}));

describe('SyncTrigger Unit Tests', () => {
  it('subscribes to AppState changes and cleans up listener on unsubscribe', () => {
    const mockRemove = vi.fn();
    const spy = vi.spyOn(AppState, 'addEventListener').mockReturnValue({ remove: mockRemove } as any);

    const unsubscribe = initializeSyncTrigger();
    expect(spy).toHaveBeenCalledWith('change', expect.any(Function));

    unsubscribe();
    expect(mockRemove).toHaveBeenCalled();
  });
});
