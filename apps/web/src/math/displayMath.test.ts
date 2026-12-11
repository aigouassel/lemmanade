import { describe, expect, it } from "vitest";
import { displayMathOnOwnLines } from "./displayMath.ts";

describe("displayMathOnOwnLines", () => {
  it("moves an inline $$…$$ onto its own lines", () => {
    expect(displayMathOnOwnLines("Donc $$x = 1$$ et fin.")).toBe("Donc \n\n$$\nx = 1\n$$\n\n et fin.");
  });

  it("leaves single-dollar math alone and handles several blocks", () => {
    expect(displayMathOnOwnLines("$a$ puis $$b$$, $$c$$")).toBe("$a$ puis \n\n$$\nb\n$$\n\n, \n\n$$\nc\n$$\n\n");
  });

  it("keeps a multi-line block intact", () => {
    expect(displayMathOnOwnLines("$$\n\\sum_n a_n\n$$")).toBe("\n\n$$\n\\sum_n a_n\n$$\n\n");
  });
});
