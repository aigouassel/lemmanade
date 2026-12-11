import { generateKeyPair } from "jose";
import { Hono } from "hono";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { creerEmetteurDeTest } from "../test/jwt.ts";
import { authentification, CompteInconnu, type AuthEnv } from "./auth.ts";

const SUB = "51b65d52-9c44-4982-9762-7f3a151f1689";
let emetteur: Awaited<ReturnType<typeof creerEmetteurDeTest>>;

beforeAll(async () => {
  emetteur = await creerEmetteurDeTest();
});

describe("verificateurNeonAuth", () => {
  it("accepte un token bien signé et renvoie l'identité", async () => {
    const token = await emetteur.signer(SUB, { email: "dev@lemmanade.local" });
    await expect(emetteur.verifier(token)).resolves.toEqual({ utilisateurId: SUB, email: "dev@lemmanade.local" });
  });

  it("refuse un token signé par une autre clé", async () => {
    const { privateKey: autreCle } = await generateKeyPair("EdDSA", { crv: "Ed25519" });
    const token = await emetteur.signer(SUB, {}, autreCle);
    await expect(emetteur.verifier(token)).rejects.toThrow();
  });

  it("refuse un autre émetteur", async () => {
    const token = await emetteur.signer(SUB, { issuer: "https://pirate.example" });
    await expect(emetteur.verifier(token)).rejects.toThrow();
  });

  it("refuse une autre audience", async () => {
    const token = await emetteur.signer(SUB, { audience: "https://autre-app.example" });
    await expect(emetteur.verifier(token)).rejects.toThrow();
  });

  it("refuse un token expiré", async () => {
    const token = await emetteur.signer(SUB, { exp: Math.floor(Date.now() / 1000) - 60 });
    await expect(emetteur.verifier(token)).rejects.toThrow();
  });

  it("refuse un token altéré", async () => {
    const token = await emetteur.signer(SUB);
    const [entete, , signature] = token.split(".");
    const charge = Buffer.from(JSON.stringify({ sub: "quelqu-un-d-autre" })).toString("base64url");
    await expect(emetteur.verifier(`${entete}.${charge}.${signature}`)).rejects.toThrow();
  });
});

describe("middleware authentification", () => {
  function appDeTest() {
    const assurerProfil = vi.fn(async (_id: string) => {});
    const app = new Hono<AuthEnv>().get("/moi", authentification(emetteur.verifier, assurerProfil), (c) =>
      c.json(c.get("identite")),
    );
    return { app, assurerProfil };
  }

  it("répond 401 sans en-tête Authorization", async () => {
    const { app, assurerProfil } = appDeTest();
    const res = await app.request("/moi");
    expect(res.status).toBe(401);
    expect(assurerProfil).not.toHaveBeenCalled();
  });

  it("répond 401 avec un schéma autre que Bearer", async () => {
    const { app } = appDeTest();
    const res = await app.request("/moi", { headers: { Authorization: "Basic abc" } });
    expect(res.status).toBe(401);
  });

  it("répond 401 avec un token invalide, sans créer de profil", async () => {
    const { app, assurerProfil } = appDeTest();
    const res = await app.request("/moi", { headers: { Authorization: "Bearer pas.un.jwt" } });
    expect(res.status).toBe(401);
    expect(assurerProfil).not.toHaveBeenCalled();
  });

  it("laisse passer un token valide, crée le profil et expose l'identité", async () => {
    const { app, assurerProfil } = appDeTest();
    const token = await emetteur.signer(SUB, { email: "dev@lemmanade.local" });
    const res = await app.request("/moi", { headers: { Authorization: `Bearer ${token}` } });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ utilisateurId: SUB, email: "dev@lemmanade.local" });
    expect(assurerProfil).toHaveBeenCalledExactlyOnceWith(SUB);
  });
});

describe("middleware authentification — compte supprimé", () => {
  it("répond 401 si le profil ne peut pas être rattaché à un compte", async () => {
    const app = new Hono<AuthEnv>().get(
      "/moi",
      authentification(emetteur.verifier, async () => {
        throw new CompteInconnu();
      }),
      (c) => c.text("ok"),
    );
    const token = await emetteur.signer(SUB);
    const res = await app.request("/moi", { headers: { Authorization: `Bearer ${token}` } });
    expect(res.status).toBe(401);
  });
});
