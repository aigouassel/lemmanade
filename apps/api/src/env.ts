import { z } from "zod";

/** Variables d'environnement validées au démarrage : on échoue tôt et lisiblement. */
const Env = z.object({
  DATABASE_URL: z.url(),
  /** URL de base Neon Auth de la branche (Console → Auth → Configuration). */
  NEON_AUTH_URL: z.url(),
  PORT: z.coerce.number().int().positive().default(8787),
});

export const env = Env.parse(process.env);
