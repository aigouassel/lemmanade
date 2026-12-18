import { describe, expect, it } from "vitest";
import { caller, testBank } from "../test/bank.ts";

const call = caller(testBank());
const ID = "00000000-0000-4000-8000-000000000001";

describe("who may call", () => {
  it("refuses a request without a key, or with an unknown one, in both workshops", async () => {
    for (const path of ["/brief", "/sheets/brief"]) {
      expect((await call("GET", path)).status).toBe(401);
      expect((await call("GET", path, "nope")).status).toBe(401);
    }
  });

  it("keeps each role to its own work: a writer cannot verify, a verifier cannot write", async () => {
    expect((await call("GET", "/pending", "writer-key")).status).toBe(403);
    expect((await call("POST", `/pending/${ID}/verdict`, "writer-key", { agrees: true, ticket: "t" })).status).toBe(403);
    expect((await call("GET", "/brief", "verifier-key")).status).toBe(403);
    expect((await call("POST", "/questions", "verifier-key", { questions: [] })).status).toBe(403);
  });

  it("lets both keys read the progress report, and no other", async () => {
    expect((await call("GET", "/progress")).status).toBe(401);
    expect((await call("GET", "/progress", "nope")).status).toBe(401);
    expect((await call("GET", "/progress", "writer-key")).status).toBe(200);
    expect((await call("GET", "/progress", "verifier-key")).status).toBe(200);
  });

  it("keeps each role to its own work on sheets too", async () => {
    expect((await call("GET", "/sheets/pending", "writer-key")).status).toBe(403);
    expect((await call("POST", `/sheets/pending/${ID}/verdict`, "writer-key", { agrees: true })).status).toBe(403);
    expect((await call("GET", "/sheets/brief", "verifier-key")).status).toBe(403);
    expect((await call("POST", "/sheets", "verifier-key", { sheets: [] })).status).toBe(403);
  });
});
