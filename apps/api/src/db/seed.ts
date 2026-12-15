/**
 * Gives three sample quizzes to an existing Neon Auth account.
 *   pnpm --filter @terramath/api db:seed you@example.com
 * The account must have been created through the app (email code or Google).
 * Idempotent: the account's quizzes are deleted and recreated.
 * Run on the Neon `dev` branch only.
 *
 * No references in the seed: the product never shows an unverified URL.
 * Quiz content stays in French: it is user-facing text.
 */
import type { Domain, Grade, Level } from "@terramath/sdk";
import { and, eq, sql } from "drizzle-orm";
import { db, sqlClient } from "./client.ts";
import { addToBank, fillSlots } from "@terramath/db/quiz";
import { answer, question, questionSeen, quiz, userProfile } from "@terramath/db/schema";

type SeedQuestion = {
  domain: Domain;
  level: Level;
  statement: string;
  solution: string;
  explanation: string;
  userAnswer?: {
    content: string;
    grading?: { grade: Grade; verdict: string; feedback: string };
  };
};

const QUIZZES: { date: string; questions: [SeedQuestion, SeedQuestion, SeedQuestion] }[] = [
  {
    date: "2026-12-10",
    questions: [
      {
        domain: "series",
        level: "L1-L2",
        statement: "La série $\\sum_{n \\ge 2} \\frac{1}{n \\ln n}$ converge-t-elle ?",
        solution: "Non, elle diverge.",
        explanation:
          "$t \\mapsto \\frac{1}{t \\ln t}$ est positive et décroissante sur $[2, +\\infty[$, donc la série a la nature de l'intégrale. Or $\\int_2^X \\frac{dt}{t \\ln t} = \\ln \\ln X - \\ln \\ln 2 \\to +\\infty$.",
        userAnswer: {
          content: "Elle diverge, par comparaison avec l'intégrale de $\\frac{1}{t \\ln t}$ qui vaut $\\ln \\ln X$.",
          grading: {
            grade: "correct",
            verdict: "Juste.",
            feedback: "Raisonnement complet : la décroissance de $\\frac{1}{t\\ln t}$ justifie la comparaison série-intégrale.",
          },
        },
      },
      {
        domain: "groups",
        level: "L3",
        statement: "Soit $p$ premier. Tout groupe d'ordre $p^2$ est-il abélien ?",
        solution: "Oui.",
        explanation:
          "Par l'équation aux classes, le centre $Z(G)$ d'un $p$-groupe est non trivial. Si $|Z(G)| = p$, alors $G/Z(G)$ est d'ordre $p$ donc cyclique, ce qui force $G$ abélien, donc $Z(G) = G$ : contradiction. Ainsi $Z(G) = G$.",
        userAnswer: {
          content: "Oui, car le centre d'un $p$-groupe n'est pas trivial.",
          grading: {
            grade: "partial",
            verdict: "Conclusion juste, argument incomplet.",
            feedback:
              "Le centre non trivial ne suffit pas : il faut exclure $|Z(G)| = p$. Dans ce cas $G/Z(G)$ serait cyclique, et un groupe dont le quotient par le centre est cyclique est abélien.",
          },
        },
      },
      {
        domain: "functional-analysis",
        level: "M1",
        statement:
          "Dans $\\ell^2(\\mathbb{N})$, la suite $(e_n)$ de la base hilbertienne canonique converge-t-elle faiblement ? En norme ?",
        solution: "Faiblement vers $0$, mais pas en norme.",
        explanation:
          "Pour tout $x \\in \\ell^2$, $\\langle x, e_n \\rangle = x_n \\to 0$ car $\\sum |x_n|^2 < \\infty$. En revanche $\\|e_n - e_m\\| = \\sqrt{2}$ pour $n \\ne m$ : la suite n'est pas de Cauchy.",
        userAnswer: { content: "Faiblement vers $0$ (Bessel), mais pas en norme car $\\|e_n\\| = 1$." },
      },
    ],
  },
  {
    date: "2026-12-09",
    questions: [
      {
        domain: "number-theory",
        level: "L1-L2",
        statement: "Quel est le chiffre des unités de $7^{2026}$ ?",
        solution: "$9$.",
        explanation:
          "Modulo $10$, les puissances de $7$ cyclent avec période $4$ : $7, 9, 3, 1$. Comme $2026 \\equiv 2 \\pmod 4$, $7^{2026} \\equiv 7^2 \\equiv 9 \\pmod{10}$.",
        userAnswer: {
          content: "$7^4 \\equiv 1 \\pmod{10}$ et $2026 = 4 \\cdot 506 + 2$, donc $9$.",
          grading: { grade: "correct", verdict: "Juste.", feedback: "Exactement l'argument attendu." },
        },
      },
      {
        domain: "topology",
        level: "L3",
        statement: "Une partie de $\\mathbb{R}$ à la fois ouverte et fermée est-elle forcément $\\emptyset$ ou $\\mathbb{R}$ ?",
        solution: "Oui.",
        explanation:
          "C'est la connexité de $\\mathbb{R}$. Si $A$ est ouvert-fermé, non vide et distinct de $\\mathbb{R}$, prendre $a \\in A$, $b \\notin A$ avec $a < b$, et $s = \\sup\\{x \\in [a,b] : [a,x] \\subset A\\}$ : la fermeture donne $s \\in A$, l'ouverture permet de dépasser $s$, contradiction.",
        userAnswer: {
          content: "Oui, parce que $\\mathbb{R}$ est connexe (c'est un intervalle).",
          grading: {
            grade: "correct",
            verdict: "Juste.",
            feedback: "Correct : les connexes de $\\mathbb{R}$ sont les intervalles, et c'est exactement la définition de la connexité.",
          },
        },
      },
      {
        domain: "probability",
        level: "M1",
        statement:
          "Soient $(X_n)$ i.i.d. de loi de Cauchy standard et $\\bar X_n = \\frac{1}{n}\\sum_{k=1}^n X_k$. La suite $(\\bar X_n)$ converge-t-elle en probabilité vers une constante ?",
        solution: "Non : $\\bar X_n$ suit encore la loi de Cauchy standard.",
        explanation:
          "La fonction caractéristique est $\\varphi(t) = e^{-|t|}$, donc $\\varphi_{\\bar X_n}(t) = \\varphi(t/n)^n = e^{-|t|}$. La loi ne dépend pas de $n$ et n'est pas un Dirac. La loi des grands nombres ne s'applique pas : $X_1$ n'est pas intégrable.",
        userAnswer: {
          content: "Oui, vers $0$, par la loi des grands nombres et la symétrie de la loi.",
          grading: {
            grade: "incorrect",
            verdict: "Faux : piège classique.",
            feedback:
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
        domain: "linear-algebra",
        level: "L1-L2",
        statement: "Une matrice $A \\in M_n(\\mathbb{R})$ telle que $A^2 = 0$ peut-elle être non nulle ? Quel est son rang maximal ?",
        solution: "Oui ; le rang maximal est $\\lfloor n/2 \\rfloor$.",
        explanation:
          "$A^2 = 0$ équivaut à $\\operatorname{Im} A \\subset \\operatorname{Ker} A$, d'où $\\operatorname{rg} A \\le n - \\operatorname{rg} A$. Le rang $\\lfloor n/2 \\rfloor$ est atteint par une matrice diagonale par blocs $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$.",
        userAnswer: {
          content: "Oui, par exemple $E_{12}$.",
          grading: {
            grade: "partial",
            verdict: "Première partie juste, rang maximal absent.",
            feedback:
              "L'exemple est bon. Pour le rang : $\\operatorname{Im} A \\subset \\operatorname{Ker} A$ donne $\\operatorname{rg} A \\le \\lfloor n/2 \\rfloor$, borne atteinte par blocs.",
          },
        },
      },
      {
        domain: "complex-analysis",
        level: "L3",
        statement: "Calculer $\\int_{-\\infty}^{+\\infty} \\frac{dx}{1 + x^4}$.",
        solution: "$\\frac{\\pi}{\\sqrt{2}}$.",
        explanation:
          "Par les résidus sur un demi-cercle supérieur : les pôles $e^{i\\pi/4}$ et $e^{3i\\pi/4}$ ont pour résidus $\\frac{1}{4z^3}$, dont la somme vaut $-\\frac{i}{2\\sqrt{2}}$. L'intégrale vaut $2i\\pi \\cdot \\left(-\\frac{i}{2\\sqrt 2}\\right) = \\frac{\\pi}{\\sqrt 2}$.",
      },
      {
        domain: "measure-and-integration",
        level: "M1",
        statement: "Existe-t-il un ouvert dense de $\\mathbb{R}$ de mesure de Lebesgue inférieure à $1$ ?",
        solution: "Oui, et même de mesure arbitrairement petite.",
        explanation:
          "Énumérer $\\mathbb{Q} = \\{q_k\\}$ et poser $U = \\bigcup_k \\left]q_k - \\varepsilon 2^{-k-1}, q_k + \\varepsilon 2^{-k-1}\\right[$. $U$ est ouvert, contient $\\mathbb{Q}$ donc est dense, et $\\lambda(U) \\le \\sum_k \\varepsilon 2^{-k} = 2\\varepsilon$.",
      },
    ],
  },
];

async function seed(email: string) {
  await db.transaction(async (tx) => {
    // neon_auth.user belongs to Neon: a plain SQL read, without declaring it in Drizzle.
    const [account] = await tx.execute<{ id: string }>(sql`select id from neon_auth."user" where email = ${email}`);
    if (!account) throw new Error(`No Neon Auth account for ${email}: sign in through the app first.`);
    const userId = account.id;

    await tx.insert(userProfile).values({ id: userId }).onConflictDoNothing();

    // Cascading FKs delete the quizzes' slots and answers; the questions stay in the bank.
    // The account starts afresh: it has seen nothing.
    await tx.delete(quiz).where(eq(quiz.userId, userId));
    await tx.delete(questionSeen).where(eq(questionSeen.userId, userId));

    for (const q of QUIZZES) {
      const [created] = await tx.insert(quiz).values({ userId, date: q.date }).returning({ id: quiz.id });
      if (!created) throw new Error(`Could not insert the quiz of ${q.date}`);

      const ids: string[] = [];
      for (const { userAnswer: _, ...sq } of q.questions) {
        // Re-seeding reuses the seed's questions already in the bank instead of duplicating them.
        const [existing] = await tx
          .select({ id: question.id })
          .from(question)
          .where(and(eq(question.statement, sq.statement), eq(question.level, sq.level), eq(question.domain, sq.domain)))
          .limit(1);
        ids.push(existing?.id ?? (await addToBank(tx, [sq], "verified"))[0]!);
      }
      await fillSlots(tx, userId, created.id, ids);

      const answers = q.questions.flatMap((sq, i) =>
        sq.userAnswer
          ? [
              {
                quizId: created.id,
                position: i + 1,
                content: sq.userAnswer.content,
                ...(sq.userAnswer.grading && { ...sq.userAnswer.grading, gradedAt: new Date() }),
              },
            ]
          : [],
      );
      if (answers.length > 0) await tx.insert(answer).values(answers);
    }
  });

  console.log(`Seed OK: ${QUIZZES.length} quizzes for ${email}`);
}

const email = process.argv[2];
if (!email) {
  console.error("Usage: pnpm --filter @terramath/api db:seed <email>");
  process.exit(1);
}

try {
  await seed(email);
} finally {
  await sqlClient.end();
}
