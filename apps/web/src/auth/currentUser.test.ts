import { describe, expect, it } from "vitest";
import { currentUserState, sessionExpired, type CurrentUser } from "./currentUser.ts";

const user = { id: "u1", email: "ada@example.org" };
const signedIn: CurrentUser = { kind: "signedIn", user };

describe("currentUserState", () => {
  it("is loading until the session has been read", () => {
    expect(currentUserState({ isPending: true, data: undefined })).toEqual({ kind: "loading" });
  });

  it("is a visitor once the session is read and empty", () => {
    expect(currentUserState({ isPending: false, data: null })).toEqual({ kind: "visitor" });
  });

  it("keeps only the id and the email of a signed-in user", () => {
    const data = { user: { ...user, name: "Ada", image: null }, session: { token: "jwt" } };
    expect(currentUserState({ isPending: false, data })).toEqual(signedIn);
  });

  it("stays signed in while the session is read again", () => {
    expect(currentUserState({ isPending: true, data: { user } })).toEqual(signedIn);
  });
});

describe("sessionExpired", () => {
  it("needs both a refused token and a session that is gone", () => {
    expect(sessionExpired(true, { kind: "visitor" })).toBe(true);
  });

  it("is not an expiry when the session is still there after a refusal", () => {
    expect(sessionExpired(true, signedIn)).toBe(false);
    expect(sessionExpired(true, { kind: "loading" })).toBe(false);
  });

  it("is not an expiry when a visitor was never refused (they signed out, or never signed in)", () => {
    expect(sessionExpired(false, { kind: "visitor" })).toBe(false);
  });
});
