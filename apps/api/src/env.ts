import { z } from "zod";

/** Environment variables validated at startup: fail early and readably. */
const Env = z.object({
  DATABASE_URL: z.url(),
  /** Neon Auth base URL of the branch (Console → Auth → Configuration). */
  NEON_AUTH_URL: z.url(),
  PORT: z.coerce.number().int().positive().default(8787),
});

export const env = Env.parse(process.env);
