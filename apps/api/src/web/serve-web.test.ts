import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Hono } from "hono";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { withWebApp } from "./serve-web.ts";

describe("withWebApp", () => {
  let root: string;
  let server: Hono;

  beforeAll(() => {
    // A fake build: index.html and one hashed asset.
    root = mkdtempSync(join(tmpdir(), "lemmanade-web-"));
    mkdirSync(join(root, "assets"));
    writeFileSync(join(root, "index.html"), "<!doctype html><title>lemmanade</title>");
    writeFileSync(join(root, "assets", "index-abc123.js"), "console.log('app')");

    const api = new Hono().basePath("/api");
    api.get("/health", (c) => c.json({ ok: true }));
    server = withWebApp(api, root);
  });

  afterAll(() => rmSync(root, { recursive: true, force: true }));

  it("routes /api to the API", async () => {
    const res = await server.request("/api/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("answers an unknown /api route with a JSON 404, not the web app", async () => {
    const res = await server.request("/api/nope");
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "not_found" });
  });

  it("serves build files, hashed assets cached forever", async () => {
    const res = await server.request("/assets/index-abc123.js");
    expect(res.status).toBe(200);
    expect(await res.text()).toContain("console.log");
    expect(res.headers.get("cache-control")).toContain("immutable");
  });

  it("serves index.html for app routes, always revalidated", async () => {
    for (const path of ["/", "/quiz/88a9dc07-13d7-4d6f-9d8e-a8f0c26f6d38", "/decouverte"]) {
      const res = await server.request(path);
      expect(res.status, path).toBe(200);
      expect(await res.text(), path).toContain("<title>lemmanade</title>");
      expect(res.headers.get("cache-control"), path).toBe("no-cache");
    }
  });

  it("does not serve files outside the build", async () => {
    const res = await server.request("/../package.json");
    expect(await res.text()).not.toContain('"name"');
  });
});
