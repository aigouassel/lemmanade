import { describe, expect, it } from "vitest";
import { QuizSummary } from "./quiz.ts";

describe("QuizSummary", () => {
  const valid = {
    id: "88a9dc07-13d7-4d6f-9d8e-a8f0c26f6d38",
    date: "2026-12-10",
    title: "Silent Orbit",
    slug: "silent-orbit",
    status: "ready",
    domains: ["series", "groups", "functional-analysis"],
    usage: {
      costUsd: 0.42,
      inputTokens: 12_000,
      outputTokens: 18_000,
      webSearches: 9,
    },
    fromBank: 1,
  };

  it("accepts a well-formed summary", () => {
    expect(QuizSummary.parse(valid)).toEqual(valid);
  });

  it("rejects a date-shaped id (legacy Petit Lemme format)", () => {
    expect(QuizSummary.safeParse({ ...valid, id: "2026-12-10" }).success).toBe(
      false,
    );
  });

  it("rejects an unknown domain", () => {
    expect(
      QuizSummary.safeParse({
        ...valid,
        domains: ["series", "groups", "cooking"],
      }).success,
    ).toBe(false);
  });

  it("requires exactly three domains", () => {
    expect(
      QuizSummary.safeParse({ ...valid, domains: ["series"] }).success,
    ).toBe(false);
  });

  it("accepts a quiz still generating, without questions", () => {
    const generating = {
      id: valid.id,
      date: valid.date,
      title: valid.title,
      slug: valid.slug,
      status: "generating",
    };
    expect(QuizSummary.parse(generating)).toEqual(generating);
  });

  it("requires a known failure reason on a failed quiz", () => {
    const failed = {
      id: valid.id,
      date: valid.date,
      title: valid.title,
      slug: valid.slug,
      status: "failed",
      usage: null,
    };
    expect(
      QuizSummary.safeParse({ ...failed, failure: "unverified" }).success,
    ).toBe(true);
    expect(
      QuizSummary.safeParse({
        ...failed,
        usage: undefined,
        failure: "unverified",
      }).success,
    ).toBe(false);
    expect(QuizSummary.safeParse(failed).success).toBe(false);
    expect(
      QuizSummary.safeParse({ ...failed, failure: "bad luck" }).success,
    ).toBe(false);
  });
});

describe("QuizSummary title", () => {
  it("is required", () => {
    expect(
      QuizSummary.safeParse({
        id: "8b6f0a52-9c1e-4a8e-8a3b-2f1d6e7c9a10",
        date: "2026-12-10",
        status: "generating",
      }).success,
    ).toBe(false);
  });
});
