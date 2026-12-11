import { sql, TransactionRollbackError } from "drizzle-orm";
import { db, type Db } from "../src/db/client.ts";
import { question, quiz, reponse } from "../src/db/schema.ts";

/** Compte de test Neon Auth de la branche dev (créé une fois, cf. README). */
export const EMAIL_TEST = process.env.DEV_TEST_EMAIL ?? "dev@lemmanade.local";

/**
 * Exécute `fn` dans une transaction toujours annulée : les tests écrivent librement,
 * la base `dev` n'en garde aucune trace.
 */
export async function dansUneTransactionAnnulee(fn: (tx: Db) => Promise<void>): Promise<void> {
  try {
    await db.transaction(async (tx) => {
      await fn(tx);
      tx.rollback();
    });
  } catch (e) {
    if (!(e instanceof TransactionRollbackError)) throw e;
  }
}

export async function idDuCompteDeTest(): Promise<string> {
  const [compte] = await db.execute<{ id: string }>(sql`select id from neon_auth."user" where email = ${EMAIL_TEST}`);
  if (!compte) throw new Error(`Compte de test ${EMAIL_TEST} absent de neon_auth.user (branche dev) : voir le README.`);
  return compte.id;
}

/** Crée un utilisateur Neon Auth éphémère (à utiliser dans une transaction annulée). */
export async function creerCompteEphemere(tx: Db, email: string): Promise<string> {
  const [compte] = await tx.execute<{ id: string }>(
    sql`insert into neon_auth."user" (id, name, email, "emailVerified", "createdAt", "updatedAt")
        values (gen_random_uuid(), ${email}, ${email}, false, now(), now()) returning id`,
  );
  if (!compte) throw new Error("Insertion du compte éphémère impossible");
  return compte.id;
}

/** Remplace les quiz d'un utilisateur par un quiz connu : date, 3 domaines, réponses données. */
export async function creerQuiz(
  tx: Db,
  utilisateurId: string,
  date: string,
  reponses: ({ texte: string; statut?: "juste" | "partiel" | "faux" } | null)[],
): Promise<string> {
  const [q] = await tx.insert(quiz).values({ utilisateurId, date }).returning({ id: quiz.id });
  if (!q) throw new Error("Insertion du quiz impossible");

  const domaines = ["séries", "groupes", "topologie"] as const;
  const niveaux = ["L1-L2", "L3", "M1"] as const;
  await tx.insert(question).values(
    domaines.map((domaine, i) => ({
      quizId: q.id,
      numero: i + 1,
      domaine,
      niveau: niveaux[i]!,
      enonce: `Énoncé ${i + 1}`,
      reponse: "Réponse",
      explication: "Explication",
    })),
  );

  const lignes = reponses.flatMap((r, i) =>
    r
      ? [
          {
            quizId: q.id,
            numero: i + 1,
            texte: r.texte,
            ...(r.statut && { statut: r.statut, verdict: "v", correction: "c", corrigeLe: new Date() }),
          },
        ]
      : [],
  );
  if (lignes.length > 0) await tx.insert(reponse).values(lignes);
  return q.id;
}
