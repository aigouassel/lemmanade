import { describe, expect, it } from "vitest";
import { validateSheets } from "../../sheets/validate.ts";
import { NOTIONS } from "../notions/index.ts";
import { HANDWRITTEN_SHEETS } from "./index.ts";

describe("the hand-written sheets", () => {
  it("are all valid, for notions of the graph", () => {
    expect(validateSheets(HANDWRITTEN_SHEETS, new Set(NOTIONS.map((n) => n.slug)))).toEqual([]);
  });
});
