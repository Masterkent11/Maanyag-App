import { createClient } from '@supabase/supabase-js';
import { env } from '../../core/config/env';
import { supabaseAuthStorage } from './authStorage';

export const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
  auth: {
    storage: supabaseAuthStorage,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});
