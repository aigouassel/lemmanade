import { describe, expect, it } from "vitest";
import { parseGroupOffsets } from "./mapLayout.ts";

describe("parseGroupOffsets", () => {
  it("reads the stored offsets", () => {
    expect(parseGroupOffsets('{"topology":{"x":120,"y":-40}}')).toEqual({ topology: { x: 120, y: -40 } });
  });

  it("starts from nothing when nothing is stored, or when it is not JSON", () => {
    expect(parseGroupOffsets(null)).toEqual({});
    expect(parseGroupOffsets("{oops")).toEqual({});
    expect(parseGroupOffsets("[1,2]")).toEqual({});
  });

  it("drops malformed entries and keeps the others", () => {
    expect(parseGroupOffsets('{"a":{"x":1,"y":2},"b":{"x":"1","y":2},"c":null,"d":{"x":1}}')).toEqual({ a: { x: 1, y: 2 } });
  });
});
