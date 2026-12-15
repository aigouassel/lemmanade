import type { WorkshopRepository } from "@terramath/domain/quiz";
import { describe, expect, it } from "vitest";
import { createBankApp } from "./app.ts";
import { hmacTickets } from "./tickets.ts";

const ID = "00000000-0000-4000-8000-000000000001";

/** A bank with one pending question and nothing else. */
const workshop: WorkshopRepository = {
  coverage: async () => [],
  notionsOf: async () => [],
  statementsOf: async () => [],
  unknownNotions: async () => [],
  countPending: async () => 1,
  addPending: async (questions) => questions.map((_, i) => `new-${i}`),
  pending: async () => [{ id: ID, level: "L3", domain: "groups", statement: "Statement" }],
  referenceAnswer: async (id) => (id === ID ? { solution: "S", explanation: "E" } : null),
  settle: async (id) => id === ID,
};

const app = createBankApp({
  workshop,
  keys: { writer: "writer-key", verifier: "verifier-key" },
  checkUrl: async () => true,
  tickets: hmacTickets("ticket-secret"),
});

const call = (method: string, path: string, key?: string, body?: unknown) =>
  app.request(path, {
    method,
    headers: { ...(key && { authorization: `Bearer ${key}` }), "content-type": "application/json" },
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });

describe("who may call", () => {
  it("refuses a request without a key, or with an unknown one", async () => {
    expect((await call("GET", "/brief")).status).toBe(401);
    expect((await call("GET", "/brief", "nope")).status).toBe(401);
  });

  it("keeps each role to its own work: a writer cannot verify, a verifier cannot write", async () => {
    expect((await call("GET", "/pending", "writer-key")).status).toBe(403);
    expect((await call("POST", `/pending/${ID}/verdict`, "writer-key", { agrees: true, ticket: "t" })).status).toBe(403);
    expect((await call("GET", "/brief", "verifier-key")).status).toBe(403);
    expect((await call("POST", "/questions", "verifier-key", { questions: [] })).status).toBe(403);
  });
});

describe("writing", () => {
  it("gives the writer its brief", async () => {
    const res = await call("GET", "/brief", "writer-key");

    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ room: 11, statements: [] });
  });

  it("refuses a body outside the contract: no notion, no reference", async () => {
    const question = { level: "L3", domain: "groups", statement: "A", solution: "S", explanation: "E", references: [], notions: [] };

    const res = await call("POST", "/questions", "writer-key", { questions: [question] });

    expect(res.status).toBe(400);
    expect((await res.json()).error).toBe("invalid_body");
  });

  it("answers question by question", async () => {
    const question = {
      level: "L3",
      domain: "groups",
      statement: "A",
      solution: "S",
      explanation: "E",
      references: [{ title: "T", url: "https://example.org/a", source: "Src", scope: "topic" }],
      notions: ["sylow-theorems"],
    };

    const res = await call("POST", "/questions", "writer-key", { questions: [question] });

    expect(await res.json()).toEqual({ results: [{ accepted: true, id: "new-0" }] });
  });
});

describe("verifying", () => {
  it("lists pending questions without their solution", async () => {
    const res = await call("GET", "/pending", "verifier-key");

    expect(await res.json()).toEqual({ questions: [{ id: ID, level: "L3", domain: "groups", statement: "Statement" }] });
  });

  it("gives the solution for an answer, and takes the verdict with the ticket it gave", async () => {
    const opened = await (await call("POST", `/pending/${ID}/answer`, "verifier-key", { answer: "Mine" })).json();
    expect(opened).toMatchObject({ solution: "S", explanation: "E" });

    const forged = await call("POST", `/pending/${ID}/verdict`, "verifier-key", { agrees: true, ticket: "forged" });
    expect(forged.status).toBe(403);

    const res = await call("POST", `/pending/${ID}/verdict`, "verifier-key", { agrees: true, ticket: opened.ticket });
    expect(await res.json()).toEqual({ status: "verified" });
  });

  it("requires an answer to open a solution, and a reason to refuse", async () => {
    expect((await call("POST", `/pending/${ID}/answer`, "verifier-key", { answer: "  " })).status).toBe(400);
    expect((await call("POST", `/pending/${ID}/verdict`, "verifier-key", { agrees: false, ticket: "t" })).status).toBe(400);
  });

  it("knows no question under an id that is not pending, or not an id", async () => {
    const other = "00000000-0000-4000-8000-000000000002";
    expect((await call("POST", `/pending/${other}/answer`, "verifier-key", { answer: "Mine" })).status).toBe(404);
    expect((await call("POST", "/pending/not-an-id/answer", "verifier-key", { answer: "Mine" })).status).toBe(404);
  });
});
