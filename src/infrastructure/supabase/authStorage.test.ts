import { describe, expect, it } from 'vitest';
import { supabaseAuthStorage } from './authStorage';

describe('supabaseAuthStorage', () => {
  it('stores and retrieves values', async () => {
    const key = 'sb-test-key';
    const value = '{"access_token":"test"}';

    await supabaseAuthStorage.setItem(key, value);
    expect(await supabaseAuthStorage.getItem(key)).toBe(value);

    await supabaseAuthStorage.removeItem(key);
    expect(await supabaseAuthStorage.getItem(key)).toBeNull();
  });
});
