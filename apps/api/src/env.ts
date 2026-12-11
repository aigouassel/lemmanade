import { z } from "zod";

/** Variables d'environnement validées au démarrage : on échoue tôt et lisiblement. */
const Env = z.object({
  DATABASE_URL: z.url(),
  PORT: z.coerce.number().int().positive().default(8787),
  /**
   * Temporaire, en attendant l'authentification : l'utilisateur au nom duquel l'API agit.
   * Créé par `pnpm db:seed`.
   */
  DEV_UTILISATEUR_EMAIL: z.email().default("dev@lemmanade.local"),
});

export const env = Env.parse(process.env);
