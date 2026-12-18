import { WORKSHOP_ERRORS } from "@terramath/sdk";
import type { MiddlewareHandler } from "hono";
import { timingSafeEqual } from "node:crypto";

/**
 * Who calls: the task that writes (questions or sheets), or the one that checks them. One key
 * each, shared by both workshops.
 */
export type Role = "writer" | "verifier";

/** Lets a request through only with the key of one of these roles. */
export type Guard = (...roles: Role[]) => MiddlewareHandler;

/**
 * The guard of the function, on the key of each role sent as `Authorization: Bearer …`. No key,
 * or an unknown one: 401. The key of a role not let in: 403, a role cannot do the other's work.
 */
export function keyGuard(keys: Record<Role, string>): Guard {
  return (...roles) => async (c, next) => {
    const key = /^Bearer (.+)$/.exec(c.req.header("authorization") ?? "")?.[1];
    const caller = key && (Object.keys(keys) as Role[]).find((r) => sameText(key, keys[r]));
    if (!caller) return c.json({ error: WORKSHOP_ERRORS.unauthorized }, 401);
    if (!roles.includes(caller)) return c.json({ error: WORKSHOP_ERRORS.wrongRole }, 403);
    return next();
  };
}

/** Compares in constant time: how long it takes says nothing about where two texts differ. */
export function sameText(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
