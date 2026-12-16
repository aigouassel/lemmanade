import type { Draw } from "@terramath/sdk";
import { describe, expect, it } from "vitest";
import { followDraw } from "./useDraw.ts";

const notion = { slug: "riemann-series", title: "Séries de Riemann", domain: "series", level: "L1-L2" } as const;
const ID = "3f0d6f0e-6f1b-4a54-9d6f-2f1f0a8f6b11";
const generating: Draw = { id: ID, notion, status: "generating" };
const ready: Draw = { id: ID, notion, status: "ready", exerciseId: "7c1e2b7a-0d0b-4a1c-8b53-5a0c2c0f3d22", usage: null };
const failed: Draw = { id: ID, notion, status: "failed", failure: "unverified", usage: null };

describe("followDraw", () => {
  it("follows a draw found generating, even on a first reading", () => {
    expect(followDraw(undefined, generating)).toEqual({ draw: generating, followed: true, justEnded: false });
  });

  it("does not follow a draw that was already over when the page opened", () => {
    expect(followDraw(undefined, ready)).toEqual({ draw: ready, followed: false, justEnded: false });
    expect(followDraw({ draw: ready, followed: false }, ready).followed).toBe(false);
  });

  it("keeps following the draw once it ends, and says when it just did", () => {
    const followed = { draw: generating, followed: true };

    expect(followDraw(followed, ready)).toEqual({ draw: ready, followed: true, justEnded: true });
    expect(followDraw(followed, failed)).toEqual({ draw: failed, followed: true, justEnded: true });
    // The next reading: still followed, no longer news.
    expect(followDraw({ draw: ready, followed: true }, ready)).toEqual({ draw: ready, followed: true, justEnded: false });
  });

  it("drops what it followed when another draw took its place, or none", () => {
    const other: Draw = { ...ready, id: "9a4f5d3c-2b1a-4c0d-8e7f-6a5b4c3d2e10" };

    expect(followDraw({ draw: generating, followed: true }, other).followed).toBe(false);
    expect(followDraw({ draw: generating, followed: true }, null)).toEqual({ draw: null, followed: false, justEnded: false });
  });
});
