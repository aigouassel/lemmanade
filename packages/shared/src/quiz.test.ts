import { describe, expect, it } from "vitest";
import { QuizResume, score } from "./quiz.ts";

describe("score", () => {
  it("compte 1 par juste, 0,5 par partiel, 0 sinon", () => {
    expect(score(["juste", "partiel", "faux"])).toBe(1.5);
    expect(score(["juste", "juste", "juste"])).toBe(3);
    expect(score(["non-corrigee", "vide", "faux"])).toBe(0);
  });
});

describe("QuizResume", () => {
  const valide = {
    id: "88a9dc07-13d7-4d6f-9d8e-a8f0c26f6d38",
    date: "2026-12-10",
    domaines: ["séries", "groupes", "analyse fonctionnelle"],
    pastilles: ["juste", "partiel", "vide"],
  };

  it("accepte un résumé conforme", () => {
    expect(QuizResume.parse(valide)).toEqual(valide);
  });

  it("refuse un id au format date (ancien format Petit Lemme)", () => {
    expect(QuizResume.safeParse({ ...valide, id: "2026-12-10" }).success).toBe(false);
  });

  it("refuse un domaine inconnu", () => {
    expect(QuizResume.safeParse({ ...valide, domaines: ["séries", "groupes", "cuisine"] }).success).toBe(false);
  });

  it("exige exactement trois pastilles", () => {
    expect(QuizResume.safeParse({ ...valide, pastilles: ["juste"] }).success).toBe(false);
  });
});
