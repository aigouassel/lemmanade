import { generateKeyPair } from "jose";
import { Hono } from "hono";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { createTestIssuer } from "../test/jwt.ts";
import { AUTH_ERRORS, authenticate, UnknownAccountError, type AuthEnv } from "./auth.ts";

const SUB = "51b65d52-9c44-4982-9762-7f3a151f1689";
let issuer: Awaited<ReturnType<typeof createTestIssuer>>;

beforeAll(async () => {
  issuer = await createTestIssuer();
});

describe("neonAuthVerifier", () => {
  it("accepts a properly signed token and returns the identity", async () => {
    const token = await issuer.sign(SUB, { email: "dev@lemmanade.local" });
    await expect(issuer.verify(token)).resolves.toEqual({ userId: SUB, email: "dev@lemmanade.local" });
  });

  it("rejects a token signed with another key", async () => {
    const { privateKey: otherKey } = await generateKeyPair("EdDSA", { crv: "Ed25519" });
    const token = await issuer.sign(SUB, {}, otherKey);
    await expect(issuer.verify(token)).rejects.toThrow();
  });

  it("rejects another issuer", async () => {
    const token = await issuer.sign(SUB, { issuer: "https://attacker.example" });
    await expect(issuer.verify(token)).rejects.toThrow();
  });

  it("rejects another audience", async () => {
    const token = await issuer.sign(SUB, { audience: "https://other-app.example" });
    await expect(issuer.verify(token)).rejects.toThrow();
  });

  it("rejects an expired token", async () => {
    const token = await issuer.sign(SUB, { exp: Math.floor(Date.now() / 1000) - 60 });
    await expect(issuer.verify(token)).rejects.toThrow();
  });

  it("rejects a tampered token", async () => {
    const token = await issuer.sign(SUB);
    const [header, , signature] = token.split(".");
    const payload = Buffer.from(JSON.stringify({ sub: "someone-else" })).toString("base64url");
    await expect(issuer.verify(`${header}.${payload}.${signature}`)).rejects.toThrow();
  });
});

describe("authenticate middleware", () => {
  function testApp(ensureProfile = vi.fn(async (_id: string) => {})) {
    const app = new Hono<AuthEnv>().get("/me", authenticate(issuer.verify, ensureProfile), (c) =>
      c.json(c.get("identity")),
    );
    return { app, ensureProfile };
  }

  it("answers 401 without an Authorization header", async () => {
    const { app, ensureProfile } = testApp();
    const res = await app.request("/me");
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: AUTH_ERRORS.missing });
    expect(ensureProfile).not.toHaveBeenCalled();
  });

  it("answers 401 with a scheme other than Bearer", async () => {
    const { app } = testApp();
    const res = await app.request("/me", { headers: { Authorization: "Basic abc" } });
    expect(res.status).toBe(401);
  });

  it("answers 401 with an invalid token, without creating a profile", async () => {
    const { app, ensureProfile } = testApp();
    const res = await app.request("/me", { headers: { Authorization: "Bearer not.a.jwt" } });
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: AUTH_ERRORS.invalid });
    expect(ensureProfile).not.toHaveBeenCalled();
  });

  it("lets a valid token through, creates the profile and exposes the identity", async () => {
    const { app, ensureProfile } = testApp();
    const token = await issuer.sign(SUB, { email: "dev@lemmanade.local" });
    const res = await app.request("/me", { headers: { Authorization: `Bearer ${token}` } });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ userId: SUB, email: "dev@lemmanade.local" });
    expect(ensureProfile).toHaveBeenCalledExactlyOnceWith(SUB);
  });

  it("answers 401 when the profile cannot be linked to an account", async () => {
    const { app } = testApp(
      vi.fn(async () => {
        throw new UnknownAccountError();
      }),
    );
    const token = await issuer.sign(SUB);
    const res = await app.request("/me", { headers: { Authorization: `Bearer ${token}` } });
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: AUTH_ERRORS.unknownAccount });
  });
});
