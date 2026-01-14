import { z } from 'zod';

const envSchema = z.object({
  // App
  VITE_APP_NAME: z.string().default('Momentum Engine'),
  VITE_APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  
  // API (Stubbed for now)
  VITE_API_URL: z.string().url().optional(),
  
  // Analytics (Stubbed for now)
  VITE_SENTRY_DSN: z.string().optional(),
  VITE_POSTHOG_KEY: z.string().optional(),
});

export const env = envSchema.parse({
  VITE_APP_NAME: import.meta.env.VITE_APP_NAME,
  VITE_APP_ENV: import.meta.env.VITE_APP_ENV,
  VITE_API_URL: import.meta.env.VITE_API_URL,
  VITE_SENTRY_DSN: import.meta.env.VITE_SENTRY_DSN,
  VITE_POSTHOG_KEY: import.meta.env.VITE_POSTHOG_KEY,
});

export const isDev = env.VITE_APP_ENV === 'development';
export const isProd = env.VITE_APP_ENV === 'production';
