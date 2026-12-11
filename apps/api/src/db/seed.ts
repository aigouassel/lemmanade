/**
 * Donne trois quiz d'exemple à un compte Neon Auth existant.
 *   pnpm --filter @lemmanade/api db:seed toi@exemple.fr
 * Le compte doit avoir été créé via l'app (connexion par code ou Google).
 * Idempotent : les quiz de ce compte sont supprimés puis recréés.
 * À n'exécuter que sur la branche Neon `dev`.
 *
 * Pas de références dans le seed : le produit n'affiche jamais une URL non vérifiée.
 */
import type { Domaine, Niveau, Statut } from "@lemmanade/shared";
import { eq, sql } from "drizzle-orm";
import { db, sqlClient } from "./client.ts";
import { question, quiz, reponse, utilisateur } from "./schema.ts";

type QuestionSeed = {
  domaine: Domaine;
  niveau: Niveau;
  enonce: string;
  reponse: string;
  explication: string;
  reponseUtilisateur?: {
    texte: string;
    correction?: { statut: Statut; verdict: string; correction: string };
  };
};

const QUIZ: { date: string; questions: [QuestionSeed, QuestionSeed, QuestionSeed] }[] = [
  {
    date: "2026-12-10",
    questions: [
      {
        domaine: "séries",
        niveau: "L1-L2",
        enonce: "La série $\\sum_{n \\ge 2} \\frac{1}{n \\ln n}$ converge-t-elle ?",
        reponse: "Non, elle diverge.",
        explication:
          "$t \\mapsto \\frac{1}{t \\ln t}$ est positive et décroissante sur $[2, +\\infty[$, donc la série a la nature de l'intégrale. Or $\\int_2^X \\frac{dt}{t \\ln t} = \\ln \\ln X - \\ln \\ln 2 \\to +\\infty$.",
        reponseUtilisateur: {
          texte: "Elle diverge, par comparaison avec l'intégrale de $\\frac{1}{t \\ln t}$ qui vaut $\\ln \\ln X$.",
          correction: {
            statut: "juste",
            verdict: "Juste.",
            correction: "Raisonnement complet : la décroissance de $\\frac{1}{t\\ln t}$ justifie la comparaison série-intégrale.",
          },
        },
      },
      {
        domaine: "groupes",
        niveau: "L3",
        enonce: "Soit $p$ premier. Tout groupe d'ordre $p^2$ est-il abélien ?",
        reponse: "Oui.",
        explication:
          "Par l'équation aux classes, le centre $Z(G)$ d'un $p$-groupe est non trivial. Si $|Z(G)| = p$, alors $G/Z(G)$ est d'ordre $p$ donc cyclique, ce qui force $G$ abélien, donc $Z(G) = G$ : contradiction. Ainsi $Z(G) = G$.",
        reponseUtilisateur: {
          texte: "Oui, car le centre d'un $p$-groupe n'est pas trivial.",
          correction: {
            statut: "partiel",
            verdict: "Conclusion juste, argument incomplet.",
            correction:
              "Le centre non trivial ne suffit pas : il faut exclure $|Z(G)| = p$. Dans ce cas $G/Z(G)$ serait cyclique, et un groupe dont le quotient par le centre est cyclique est abélien.",
          },
        },
      },
      {
        domaine: "analyse fonctionnelle",
        niveau: "M1",
        enonce:
          "Dans $\\ell^2(\\mathbb{N})$, la suite $(e_n)$ de la base hilbertienne canonique converge-t-elle faiblement ? En norme ?",
        reponse: "Faiblement vers $0$, mais pas en norme.",
        explication:
          "Pour tout $x \\in \\ell^2$, $\\langle x, e_n \\rangle = x_n \\to 0$ car $\\sum |x_n|^2 < \\infty$. En revanche $\\|e_n - e_m\\| = \\sqrt{2}$ pour $n \\ne m$ : la suite n'est pas de Cauchy.",
        reponseUtilisateur: { texte: "Faiblement vers $0$ (Bessel), mais pas en norme car $\\|e_n\\| = 1$." },
      },
    ],
  },
  {
    date: "2026-12-09",
    questions: [
      {
        domaine: "arithmétique",
        niveau: "L1-L2",
        enonce: "Quel est le chiffre des unités de $7^{2026}$ ?",
        reponse: "$9$.",
        explication:
          "Modulo $10$, les puissances de $7$ cyclent avec période $4$ : $7, 9, 3, 1$. Comme $2026 \\equiv 2 \\pmod 4$, $7^{2026} \\equiv 7^2 \\equiv 9 \\pmod{10}$.",
        reponseUtilisateur: {
          texte: "$7^4 \\equiv 1 \\pmod{10}$ et $2026 = 4 \\cdot 506 + 2$, donc $9$.",
          correction: { statut: "juste", verdict: "Juste.", correction: "Exactement l'argument attendu." },
        },
      },
      {
        domaine: "topologie",
        niveau: "L3",
        enonce: "Une partie de $\\mathbb{R}$ à la fois ouverte et fermée est-elle forcément $\\emptyset$ ou $\\mathbb{R}$ ?",
        reponse: "Oui.",
        explication:
          "C'est la connexité de $\\mathbb{R}$. Si $A$ est ouvert-fermé, non vide et distinct de $\\mathbb{R}$, prendre $a \\in A$, $b \\notin A$ avec $a < b$, et $s = \\sup\\{x \\in [a,b] : [a,x] \\subset A\\}$ : la fermeture donne $s \\in A$, l'ouverture permet de dépasser $s$, contradiction.",
        reponseUtilisateur: {
          texte: "Oui, parce que $\\mathbb{R}$ est connexe (c'est un intervalle).",
          correction: {
            statut: "juste",
            verdict: "Juste.",
            correction: "Correct : les connexes de $\\mathbb{R}$ sont les intervalles, et c'est exactement la définition de la connexité.",
          },
        },
      },
      {
        domaine: "probabilités",
        niveau: "M1",
        enonce:
          "Soient $(X_n)$ i.i.d. de loi de Cauchy standard et $\\bar X_n = \\frac{1}{n}\\sum_{k=1}^n X_k$. La suite $(\\bar X_n)$ converge-t-elle en probabilité vers une constante ?",
        reponse: "Non : $\\bar X_n$ suit encore la loi de Cauchy standard.",
        explication:
          "La fonction caractéristique est $\\varphi(t) = e^{-|t|}$, donc $\\varphi_{\\bar X_n}(t) = \\varphi(t/n)^n = e^{-|t|}$. La loi ne dépend pas de $n$ et n'est pas un Dirac. La loi des grands nombres ne s'applique pas : $X_1$ n'est pas intégrable.",
        reponseUtilisateur: {
          texte: "Oui, vers $0$, par la loi des grands nombres et la symétrie de la loi.",
          correction: {
            statut: "faux",
            verdict: "Faux : piège classique.",
            correction:
              "La loi des grands nombres exige $\\mathbb{E}|X_1| < \\infty$, ce qui est faux pour la loi de Cauchy. Par fonction caractéristique, $\\bar X_n$ a la même loi que $X_1$ pour tout $n$.",
          },
        },
      },
    ],
  },
  {
    date: "2026-12-08",
    questions: [
      {
        domaine: "algèbre linéaire",
        niveau: "L1-L2",
        enonce: "Une matrice $A \\in M_n(\\mathbb{R})$ telle que $A^2 = 0$ peut-elle être non nulle ? Quel est son rang maximal ?",
        reponse: "Oui ; le rang maximal est $\\lfloor n/2 \\rfloor$.",
        explication:
          "$A^2 = 0$ équivaut à $\\operatorname{Im} A \\subset \\operatorname{Ker} A$, d'où $\\operatorname{rg} A \\le n - \\operatorname{rg} A$. Le rang $\\lfloor n/2 \\rfloor$ est atteint par une matrice diagonale par blocs $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$.",
        reponseUtilisateur: {
          texte: "Oui, par exemple $E_{12}$.",
          correction: {
            statut: "partiel",
            verdict: "Première partie juste, rang maximal absent.",
            correction:
              "L'exemple est bon. Pour le rang : $\\operatorname{Im} A \\subset \\operatorname{Ker} A$ donne $\\operatorname{rg} A \\le \\lfloor n/2 \\rfloor$, borne atteinte par blocs.",
          },
        },
      },
      {
        domaine: "analyse complexe",
        niveau: "L3",
        enonce: "Calculer $\\int_{-\\infty}^{+\\infty} \\frac{dx}{1 + x^4}$.",
        reponse: "$\\frac{\\pi}{\\sqrt{2}}$.",
        explication:
          "Par les résidus sur un demi-cercle supérieur : les pôles $e^{i\\pi/4}$ et $e^{3i\\pi/4}$ ont pour résidus $\\frac{1}{4z^3}$, dont la somme vaut $-\\frac{i}{2\\sqrt{2}}$. L'intégrale vaut $2i\\pi \\cdot \\left(-\\frac{i}{2\\sqrt 2}\\right) = \\frac{\\pi}{\\sqrt 2}$.",
      },
      {
        domaine: "mesure et intégration",
        niveau: "M1",
        enonce: "Existe-t-il un ouvert dense de $\\mathbb{R}$ de mesure de Lebesgue inférieure à $1$ ?",
        reponse: "Oui, et même de mesure arbitrairement petite.",
        explication:
          "Énumérer $\\mathbb{Q} = \\{q_k\\}$ et poser $U = \\bigcup_k \\left]q_k - \\varepsilon 2^{-k-1}, q_k + \\varepsilon 2^{-k-1}\\right[$. $U$ est ouvert, contient $\\mathbb{Q}$ donc est dense, et $\\lambda(U) \\le \\sum_k \\varepsilon 2^{-k} = 2\\varepsilon$.",
      },
    ],
  },
];

async function seed(email: string) {
  await db.transaction(async (tx) => {
    // neon_auth.user appartient à Neon : simple lecture en SQL, sans le déclarer dans Drizzle.
    const [compte] = await tx.execute<{ id: string }>(sql`select id from neon_auth."user" where email = ${email}`);
    if (!compte) throw new Error(`Aucun compte Neon Auth pour ${email} : connecte-toi d'abord via l'app.`);
    const user = { id: compte.id };

    await tx.insert(utilisateur).values(user).onConflictDoNothing();

    // Les FK en cascade suppriment questions, références et réponses.
    await tx.delete(quiz).where(eq(quiz.utilisateurId, user.id));

    for (const q of QUIZ) {
      const [created] = await tx.insert(quiz).values({ utilisateurId: user.id, date: q.date }).returning({ id: quiz.id });
      if (!created) throw new Error(`Insertion du quiz du ${q.date} impossible`);

      await tx.insert(question).values(
        q.questions.map(({ reponseUtilisateur: _, ...qs }, i) => ({ ...qs, quizId: created.id, numero: i + 1 })),
      );

      const reponses = q.questions.flatMap((qs, i) =>
        qs.reponseUtilisateur
          ? [
              {
                quizId: created.id,
                numero: i + 1,
                texte: qs.reponseUtilisateur.texte,
                ...(qs.reponseUtilisateur.correction && {
                  ...qs.reponseUtilisateur.correction,
                  corrigeLe: new Date(),
                }),
              },
            ]
          : [],
      );
      if (reponses.length > 0) await tx.insert(reponse).values(reponses);
    }
  });

  console.log(`Seed OK : ${QUIZ.length} quiz pour ${email}`);
}

const email = process.argv[2];
if (!email) {
  console.error("Usage : pnpm --filter @lemmanade/api db:seed <email>");
  process.exit(1);
}

try {
  await seed(email);
} finally {
  await sqlClient.end();
}
