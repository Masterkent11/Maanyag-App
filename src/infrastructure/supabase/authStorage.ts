import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { logger } from '../../core/logger';

const memoryStore = new Map<string, string>();
let useMemoryFallback = false;

function isWeb(): boolean {
  return Platform.OS === 'web';
}

async function readPersistent(key: string): Promise<string | null> {
  if (isWeb()) {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(key);
  }
  return AsyncStorage.getItem(key);
}

async function writePersistent(key: string, value: string): Promise<void> {
  if (isWeb()) {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, value);
    }
    return;
  }
  await AsyncStorage.setItem(key, value);
}

async function deletePersistent(key: string): Promise<void> {
  if (isWeb()) {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(key);
    }
    return;
  }
  await AsyncStorage.removeItem(key);
}

function logStorageError(action: string, err: unknown): void {
  logger.warn(`Supabase auth storage ${action} failed; switching to memory fallback`, {
    error: err instanceof Error ? err.message : String(err),
  });
}

/**
 * Supabase auth storage with in-memory fallback when native persistence fails
 * (e.g. corrupted iOS simulator ExponentExperienceData directory).
 */
export const supabaseAuthStorage = {
  getItem: async (key: string): Promise<string | null> => {
    if (useMemoryFallback) {
      return memoryStore.get(key) ?? null;
    }

    try {
      const value = await readPersistent(key);
      if (value !== null) {
        memoryStore.set(key, value);
      }
      return value ?? memoryStore.get(key) ?? null;
    } catch (err) {
      logStorageError('read', err);
      useMemoryFallback = true;
      return memoryStore.get(key) ?? null;
    }
  },

  setItem: async (key: string, value: string): Promise<void> => {
    memoryStore.set(key, value);

    if (useMemoryFallback) return;

    try {
      await writePersistent(key, value);
    } catch (err) {
      logStorageError('write', err);
      useMemoryFallback = true;
    }
  },

  removeItem: async (key: string): Promise<void> => {
    memoryStore.delete(key);

    if (useMemoryFallback) return;

    try {
      await deletePersistent(key);
    } catch (err) {
      logStorageError('remove', err);
      useMemoryFallback = true;
    }
  },
};
