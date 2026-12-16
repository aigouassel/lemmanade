import { describe, expect, it, vi } from "vitest";
import { urlLoadsWith } from "./url-loads.ts";

/** A fetch that answers the given statuses in turn (`"down"`: the network fails). */
function answering(...answers: (number | "down")[]) {
  const queue = [...answers];
  return vi.fn(async () => {
    const next = queue.shift();
    if (next === undefined || next === "down") throw new TypeError("fetch failed");
    return new Response(null, { status: next });
  });
}

const check = (fetch: ReturnType<typeof answering>) => urlLoadsWith({ fetch, sleep: async () => {} });

describe("urlLoads", () => {
  it("accepts a link that answers 200", async () => {
    expect(await check(answering(200))("https://fr.wikipedia.org/wiki/Lemme")).toBe(true);
  });

  it("refuses a link that is not https, without loading it", async () => {
    const fetch = answering(200);

    expect(await check(fetch)("http://example.org/notes.pdf")).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("calls a 404 dead at once: the document is gone", async () => {
    const fetch = answering(404, 200);

    expect(await check(fetch)("https://example.org/gone.pdf")).toBe(false);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("tries again after no answer, a server error or too many requests", async () => {
    expect(await check(answering("down", 200))("https://example.org/a.pdf")).toBe(true);
    expect(await check(answering(503, 200))("https://example.org/b.pdf")).toBe(true);
    expect(await check(answering(429, 200))("https://example.org/c.pdf")).toBe(true);
  });

  it("calls a link dead when the second attempt fails too", async () => {
    const fetch = answering("down", 502);

    expect(await check(fetch)("https://example.org/slow.pdf")).toBe(false);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
