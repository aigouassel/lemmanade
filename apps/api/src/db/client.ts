import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "../env.ts";
import * as schema from "./schema.ts";

/*
 * Connexion TCP directe à Neon (pas le pooler) : le serveur Node vit longtemps et garde
 * son propre petit pool. `max: 5` reste sous les limites de connexions d'un compute 0.25 CU.
 */
export const sqlClient = postgres(env.DATABASE_URL, { max: 5 });

export const db = drizzle(sqlClient, { schema });
/**
 * Ce qu'attendent les fonctions d'accès aux données : la base, ou une transaction en cours
 * (les tests d'intégration exécutent tout dans une transaction annulée à la fin).
 */
export type Db = typeof db | Parameters<Parameters<typeof db.transaction>[0]>[0];
