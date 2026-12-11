import type { Domaine, Pastille, QuizResume } from "@lemmanade/shared";
import { and, asc, desc, eq } from "drizzle-orm";
import type { Db } from "../db/client.ts";
import { question, quiz, reponse } from "../db/schema.ts";

/** Une réponse vide ou absente → "vide" ; écrite mais pas corrigée → "non-corrigee". */
function pastille(r: { texte: string | null; statut: Pastille | null }): Pastille {
  if (r.texte === null || r.texte.trim() === "") return "vide";
  return r.statut ?? "non-corrigee";
}

/**
 * Le registre d'un utilisateur, du plus récent au plus ancien.
 * Une seule requête (quiz ⋈ question ⟕ reponse), regroupée ensuite en mémoire :
 * 3 lignes par quiz, l'ordre SQL donne directement l'ordre d'affichage.
 */
export async function listerRegistre(db: Db, utilisateurId: string): Promise<QuizResume[]> {
  const lignes = await db
    .select({
      id: quiz.id,
      date: quiz.date,
      domaine: question.domaine,
      texte: reponse.texte,
      statut: reponse.statut,
    })
    .from(quiz)
    .innerJoin(question, eq(question.quizId, quiz.id))
    .leftJoin(reponse, and(eq(reponse.quizId, question.quizId), eq(reponse.numero, question.numero)))
    .where(eq(quiz.utilisateurId, utilisateurId))
    .orderBy(desc(quiz.date), desc(quiz.creeLe), asc(quiz.id), asc(question.numero));

  const parQuiz = new Map<string, { id: string; date: string; domaines: Domaine[]; pastilles: Pastille[] }>();
  for (const l of lignes) {
    let q = parQuiz.get(l.id);
    if (!q) {
      q = { id: l.id, date: l.date, domaines: [], pastilles: [] };
      parQuiz.set(l.id, q);
    }
    q.domaines.push(l.domaine);
    q.pastilles.push(pastille(l));
  }
  return [...parQuiz.values()];
}
