import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  creerCompteEphemere,
  creerQuiz,
  dansUneTransactionAnnulee,
  EMAIL_TEST,
  idDuCompteDeTest,
} from "../../test/db.ts";
import { creerEmetteurDeTest } from "../../test/jwt.ts";
import { creerApp } from "../app.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { quiz, utilisateur } from "../db/schema.ts";

/*
 * GET /api/quizzes contre la vraie base (branche Neon dev), avec le compte de test
 * dev@lemmanade.local. Chaque test s'exécute dans une transaction annulée.
 */

let emetteur: Awaited<ReturnType<typeof creerEmetteurDeTest>>;
let compteTest: string;

beforeAll(async () => {
  emetteur = await creerEmetteurDeTest();
  compteTest = await idDuCompteDeTest();
});

afterAll(async () => {
  await sqlClient.end();
});

async function getRegistre(tx: Db, sub: string) {
  const app = creerApp({ db: tx, verifierToken: emetteur.verifier, ping: async () => {} });
  const token = await emetteur.signer(sub, { email: EMAIL_TEST });
  return app.request("/api/quizzes", { headers: { Authorization: `Bearer ${token}` } });
}

describe("GET /api/quizzes", () => {
  it("renvoie le registre du compte, du plus récent au plus ancien, avec les bonnes pastilles", async () => {
    await dansUneTransactionAnnulee(async (tx) => {
      await tx.delete(quiz).where(eq(quiz.utilisateurId, compteTest));
      await tx.insert(utilisateur).values({ id: compteTest }).onConflictDoNothing();
      const ancien = await creerQuiz(tx, compteTest, "2026-12-01", [null, null, null]);
      const recent = await creerQuiz(tx, compteTest, "2026-12-05", [
        { texte: "ok", statut: "juste" },
        { texte: "bof", statut: "partiel" },
        { texte: "pas encore corrigé" },
      ]);

      const res = await getRegistre(tx, compteTest);

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual([
        {
          id: recent,
          date: "2026-12-05",
          domaines: ["séries", "groupes", "topologie"],
          pastilles: ["juste", "partiel", "non-corrigee"],
        },
        { id: ancien, date: "2026-12-01", domaines: ["séries", "groupes", "topologie"], pastilles: ["vide", "vide", "vide"] },
      ]);
    });
  });

  it("traite une réponse blanche comme vide", async () => {
    await dansUneTransactionAnnulee(async (tx) => {
      await tx.delete(quiz).where(eq(quiz.utilisateurId, compteTest));
      await tx.insert(utilisateur).values({ id: compteTest }).onConflictDoNothing();
      await creerQuiz(tx, compteTest, "2026-12-05", [{ texte: "   " }, null, null]);

      const res = await getRegistre(tx, compteTest);

      expect((await res.json())[0].pastilles).toEqual(["vide", "vide", "vide"]);
    });
  });

  it("ne montre jamais les quiz d'un autre utilisateur", async () => {
    await dansUneTransactionAnnulee(async (tx) => {
      await tx.delete(quiz).where(eq(quiz.utilisateurId, compteTest));
      const autre = await creerCompteEphemere(tx, "autre@lemmanade.test");
      await tx.insert(utilisateur).values({ id: autre });
      await creerQuiz(tx, autre, "2026-12-05", [null, null, null]);

      const res = await getRegistre(tx, compteTest);

      expect(await res.json()).toEqual([]);
    });
  });

  it("crée le profil applicatif à la première requête d'un nouveau compte", async () => {
    await dansUneTransactionAnnulee(async (tx) => {
      const nouveau = await creerCompteEphemere(tx, "nouveau@lemmanade.test");
      expect(await tx.select().from(utilisateur).where(eq(utilisateur.id, nouveau))).toHaveLength(0);

      const res = await getRegistre(tx, nouveau);

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual([]);
      expect(await tx.select().from(utilisateur).where(eq(utilisateur.id, nouveau))).toHaveLength(1);
    });
  });

  it("répond 401 si le compte Neon Auth n'existe plus (token encore valide)", async () => {
    await dansUneTransactionAnnulee(async (tx) => {
      const res = await getRegistre(tx, "00000000-0000-4000-8000-000000000000");

      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ erreur: "Compte inconnu" });
    });
  });
});
