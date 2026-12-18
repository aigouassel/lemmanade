import type { Relevelling } from "@terramath/domain/quiz";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { startRelevelJob } from "./relevel-job.ts";

const quiet = { log: () => {}, error: () => {} };

describe("startRelevelJob", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("runs at start, then at every interval, until stopped", async () => {
    const relevel = vi.fn(async (): Promise<Relevelling[]> => []);
    const stop = startRelevelJob(relevel, { everyMs: 1000, log: quiet });
    expect(relevel).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(2000);
    expect(relevel).toHaveBeenCalledTimes(3);

    stop();
    await vi.advanceTimersByTimeAsync(5000);
    expect(relevel).toHaveBeenCalledTimes(3);
  });

  it("never starts a run while the previous one goes on, and survives a failed run", async () => {
    let finish: () => void = () => {};
    const relevel = vi
      .fn<() => Promise<Relevelling[]>>()
      .mockImplementationOnce(() => new Promise((resolve) => (finish = () => resolve([]))))
      .mockRejectedValueOnce(new Error("database asleep"))
      .mockResolvedValue([]);
    const log = { log: vi.fn(), error: vi.fn() };
    const stop = startRelevelJob(relevel, { everyMs: 1000, log });

    await vi.advanceTimersByTimeAsync(3000);
    expect(relevel).toHaveBeenCalledTimes(1);

    finish();
    await vi.advanceTimersByTimeAsync(1000);
    expect(relevel).toHaveBeenCalledTimes(2);
    expect(log.error).toHaveBeenCalledOnce();

    await vi.advanceTimersByTimeAsync(1000);
    expect(relevel).toHaveBeenCalledTimes(3);
    stop();
  });
});
