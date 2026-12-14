import { ApiError } from "@terramath/sdk";
import { describe, expect, it } from "vitest";
import { pageState } from "./pageState.ts";

describe("pageState", () => {
  it("passes data, loading and missing through", () => {
    expect(pageState({ status: "success", data: 1, error: null })).toEqual({ kind: "ok", data: 1 });
    expect(pageState({ status: "pending", data: undefined, error: null })).toEqual({ kind: "loading" });
    expect(pageState({ status: "error", data: undefined, error: new ApiError(404, "sheet_not_found") })).toEqual({ kind: "missing" });
  });

  it("gives a failure its French message", () => {
    expect(pageState({ status: "error", data: undefined, error: new ApiError(500, undefined) })).toEqual({
      kind: "error",
      message: "Erreur inattendue (HTTP 500).",
    });
  });
});
