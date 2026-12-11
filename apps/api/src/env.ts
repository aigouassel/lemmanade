import { z } from "zod";

/** Environment variables validated at startup: fail early and readably. */
const Env = z.object({
  DATABASE_URL: z.url(),
  /** Neon Auth base URL of the branch (Console → Auth → Configuration). */
  NEON_AUTH_URL: z.url(),
  /**
   * Master keys encrypting users' Anthropic keys: `version:base64key`, comma-separated,
   * the highest version encrypts. Generate one with `openssl rand -base64 32`.
   */
  BYOK_MASTER_KEYS: z.string().min(1),
  PORT: z.coerce.number().int().positive().default(8787),
  /**
   * Built web app (apps/web/dist) served next to the API, in production only. Unset in dev,
   * where Vite serves the web app and proxies /api.
   */
  WEB_DIST_DIR: z.string().min(1).optional(),
});

export const env = Env.parse(process.env);
