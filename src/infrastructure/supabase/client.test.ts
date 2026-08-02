import { describe, expect, it } from 'vitest';
import { supabase } from './client';

describe('Supabase Client', () => {
  it('should initialize without throwing reference errors in Node/SSR environment', () => {
    expect(supabase).toBeDefined();
    expect(supabase.auth).toBeDefined();
  });
});
