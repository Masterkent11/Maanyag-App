import { z } from 'zod';

const envSchema = z.object({
  SUPABASE_URL: z.string().url().default('https://qhurdkfnwjtcizuyisgl.supabase.co'),
  SUPABASE_ANON_KEY: z.string().min(1).default('sb_publishable_JsYYXyl3C-BVjZJVuwG87A_cek_fV7X'),
  GEMINI_API_KEY: z.string().optional().default(''),
  CLOUDINARY_CLOUD_NAME: z.string().default('maanyag'),
  CLOUDINARY_UPLOAD_PRESET: z.string().default('maanyag_receipts'),
  APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
});

export type EnvConfig = z.infer<typeof envSchema>;

function getEnv(): EnvConfig {
  const rawEnv = {
    SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
    SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_KEY,
    GEMINI_API_KEY: process.env.EXPO_PUBLIC_GEMINI_API_KEY,
    CLOUDINARY_CLOUD_NAME: process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_UPLOAD_PRESET: process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET,
    APP_ENV: process.env.EXPO_PUBLIC_APP_ENV,
  };

  const parsed = envSchema.safeParse(rawEnv);
  if (!parsed.success) {
    console.warn('[ENV] Environment variable warning:', parsed.error.format());
    return envSchema.parse({});
  }

  return parsed.data;
}

export const env = getEnv();
