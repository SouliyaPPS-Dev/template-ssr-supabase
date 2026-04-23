import { createEnv } from '@t3-oss/env-core'
import { z } from 'zod'

export const env = createEnv({
  server: {
    NODE_ENV: z
      .enum(['development', 'test', 'production'])
      .default('development'),
    SERVER_URL: z.string().url().optional(),
    BETTER_AUTH_URL: z.string().url(),
    BETTER_AUTH_SECRET: z.string().min(1),
  },

  clientPrefix: 'VITE_',

  client: {
    VITE_APP_TITLE: z.string().min(1).optional(),
    VITE_SUPABASE_URL: z.string().url(),
    VITE_SUPABASE_ANON_KEY: z.string().min(1),
  },

  /**
   * For the runtime environment, we combine process.env (for server-side runtime)
   * and import.meta.env (for client-side bundling/dev server).
   */
  runtimeEnv: {
    NODE_ENV: typeof process !== 'undefined' ? process.env.NODE_ENV : undefined,
    SERVER_URL:
      typeof process !== 'undefined' ? process.env.SERVER_URL : undefined,
    BETTER_AUTH_URL:
      typeof process !== 'undefined' ? process.env.BETTER_AUTH_URL : undefined,
    BETTER_AUTH_SECRET:
      typeof process !== 'undefined'
        ? process.env.BETTER_AUTH_SECRET
        : undefined,
    VITE_APP_TITLE: import.meta.env.VITE_APP_TITLE,
    VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
    VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
  },

  /**
   * By default, this library will feed the environment variables directly to
   * the Zod validator. This ensures empty strings in .env are treated as
   * undefined.
   */
  emptyStringAsUndefined: true,

  /**
   * Skip validation during build time to avoid errors when environment
   * variables are not provided in CI/CD environments.
   */
  skipValidation: !!(
    typeof process !== 'undefined' && process.env.SKIP_ENV_VALIDATION
  ),
})
