import { describe, expect, it } from "vitest";
import { isValidTimeZone } from "../entities/time-zone.ts";

describe("isValidTimeZone", () => {
  it("accepts IANA names and refuses the rest", () => {
    expect(isValidTimeZone("Europe/Paris")).toBe(true);
    expect(isValidTimeZone("UTC")).toBe(true);
    expect(isValidTimeZone("Mars/Olympus")).toBe(false);
    expect(isValidTimeZone("")).toBe(false);
    expect(isValidTimeZone("'; drop table quiz; --")).toBe(false);
  });
});
