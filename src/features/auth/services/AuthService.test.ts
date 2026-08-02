(globalThis as any).__DEV__ = true;
import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('expo-auth-session', () => ({
  makeRedirectUri: vi.fn().mockReturnValue('maanyag://auth/callback'),
}));

vi.mock('expo-web-browser', () => ({
  maybeCompleteAuthSession: vi.fn(),
  openAuthSessionAsync: vi.fn().mockResolvedValue({ type: 'success', url: 'maanyag://auth/callback#access_token=test_tok&refresh_token=test_ref' }),
}));

import { AuthService } from './AuthService';

vi.mock('../../../infrastructure/supabase/client', () => ({
  supabase: {
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
      signUp: vi.fn().mockResolvedValue({ data: { user: { id: 'usr_123', email: 'test@maanyag.app' } }, error: null }),
      signInWithPassword: vi.fn().mockResolvedValue({ data: { user: { id: 'usr_123', email: 'test@maanyag.app' } }, error: null }),
      resetPasswordForEmail: vi.fn().mockResolvedValue({ error: null }),
      signInWithOAuth: vi.fn().mockResolvedValue({ data: { url: 'https://supabase.co/auth/v1/authorize' }, error: null }),
      setSession: vi.fn().mockResolvedValue({ data: { user: { id: 'usr_google_1', email: 'google@maanyag.app' } }, error: null }),
      signOut: vi.fn().mockResolvedValue({ error: null }),
    },
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: { id: 'usr_123', display_name: 'Test User', avatar_url: null, currency: 'PHP', language: 'en' },
          }),
        }),
      }),
      update: vi.fn().mockReturnValue({
        eq: vi.fn().mockResolvedValue({ error: null }),
      }),
    }),
  },
}));

vi.mock('../../../infrastructure/sqlite/database', () => ({
  getDatabase: vi.fn().mockResolvedValue({
    runAsync: vi.fn().mockResolvedValue({ changes: 1 }),
    getFirstAsync: vi.fn().mockResolvedValue({
      id: 'anon_12345',
      email: null,
      displayName: 'Maanyag Guest',
      avatarUrl: null,
      currency: 'PHP',
      language: 'en',
      isAnonymous: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  }),
}));

describe('AuthService Unit Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('retrieves or creates anonymous guest user when session is null', async () => {
    const user = await AuthService.getCurrentUser();
    expect(user).toBeDefined();
    expect(user.isAnonymous).toBe(true);
    expect(user.displayName).toContain('Guest');
  });

  it('executes signUpWithEmail successfully', async () => {
    const user = await AuthService.signUpWithEmail('test@maanyag.app', 'Secret123!', 'Kent User');
    expect(user).toBeDefined();
    expect(user.email).toBe('test@maanyag.app');
  });

  it('executes signInWithEmail successfully', async () => {
    const user = await AuthService.signInWithEmail('test@maanyag.app', 'Secret123!');
    expect(user).toBeDefined();
    expect(user.email).toBe('test@maanyag.app');
  });

  it('triggers resetPassword without throwing', async () => {
    await expect(AuthService.resetPassword('test@maanyag.app')).resolves.not.toThrow();
  });
});
