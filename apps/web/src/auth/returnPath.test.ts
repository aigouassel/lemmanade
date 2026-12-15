import { describe, expect, it } from "vitest";
import { returnPath, signInPath } from "./returnPath.ts";

const after = (query: string) => returnPath(new URLSearchParams(query));

describe("signInPath", () => {
  it("carries the page that was asked for, with its query", () => {
    expect(signInPath("/parametres/compte")).toBe("/connexion?retour=%2Fparametres%2Fcompte");
    expect(after(signInPath("/carte?niveau=l3&domaine=algebra").split("?")[1] ?? "")).toBe("/carte?niveau=l3&domaine=algebra");
  });

  it("opens as a sign-up, and still leads back", () => {
    expect(signInPath("/", { signUp: true })).toBe("/connexion?inscription");
    const path = signInPath("/decouverte/suites", { signUp: true });
    expect(path).toBe("/connexion?inscription&retour=%2Fdecouverte%2Fsuites");
    const params = new URLSearchParams(path.split("?")[1]);
    expect(params.has("inscription")).toBe(true);
    expect(returnPath(params)).toBe("/decouverte/suites");
  });

  it("asks for nothing when home is where sign-in leads anyway", () => {
    expect(signInPath("/")).toBe("/connexion");
    expect(signInPath("/connexion?inscription")).toBe("/connexion");
  });
});

describe("returnPath", () => {
  it("goes back to the page asked for", () => {
    expect(after("retour=/quiz")).toBe("/quiz");
    expect(after("inscription&retour=%2Fquiz%2Fmon-quiz%23q2")).toBe("/quiz/mon-quiz#q2");
  });

  it("goes home without a page to go back to", () => {
    expect(after("")).toBe("/");
    expect(after("inscription")).toBe("/");
    expect(after("retour=")).toBe("/");
  });

  it("never follows an address that leaves the app", () => {
    expect(after("retour=https://evil.example/quiz")).toBe("/");
    expect(after("retour=//evil.example")).toBe("/");
    expect(after("retour=/%5Cevil.example")).toBe("/");
    expect(after("retour=javascript:alert(1)")).toBe("/");
    expect(after("retour=quiz")).toBe("/");
  });

  it("never comes back to the sign-in page", () => {
    expect(after("retour=/connexion")).toBe("/");
    expect(after("retour=/connexion?retour=/quiz")).toBe("/");
  });
});
