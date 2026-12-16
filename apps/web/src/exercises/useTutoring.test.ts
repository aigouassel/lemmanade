import type { TutoringSession } from "@terramath/sdk";
import { describe, expect, it } from "vitest";
import { isReplying } from "./useTutoring.ts";

const AT = "2026-12-16T10:00:00.000Z";
const session = (...replies: TutoringSession["exchanges"][number]["reply"][]): TutoringSession => ({
  id: "3f0d6f0e-6f1b-4a54-9d6f-2f1f0a8f6b11",
  questionId: "7c1e2b7a-0d0b-4a1c-8b53-5a0c2c0f3d22",
  createdAt: AT,
  exchanges: replies.map((reply, i) => ({ position: i + 1, message: `Message ${i + 1}`, sentAt: AT, reply })),
});

describe("isReplying", () => {
  it("is true only while the last message waits for its reply", () => {
    expect(isReplying(session({ status: "ready", offTopic: false, text: "a", repliedAt: AT }, { status: "pending" }))).toBe(true);
    expect(isReplying(session({ status: "ready", offTopic: true, repliedAt: AT }))).toBe(false);
    expect(isReplying(session({ status: "failed", failure: "unavailable" }))).toBe(false);
  });

  it("is false without a session, or before the first message", () => {
    expect(isReplying(null)).toBe(false);
    expect(isReplying(undefined)).toBe(false);
    expect(isReplying(session())).toBe(false);
  });
});
