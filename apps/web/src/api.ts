import { ApiError } from "@terramath/sdk";
import { apiToken } from "./auth/client.ts";
import { isSessionRefusal, reportSessionRefused } from "./auth/sessionRefused.ts";

type Method = "GET" | "POST" | "PUT" | "DELETE";

/** `fresh`: past the browser's own cache, for a public resource that has just changed (they are served `max-age=300`). */
type Options = { body?: unknown; signal?: AbortSignal; fresh?: boolean };

/**
 * Authenticated call to our API: adds the Neon Auth JWT as `Authorization: Bearer`, sends
 * `body` as JSON, and returns the parsed JSON (or `undefined` for 204 No Content).
 * A session that is missing or refused is reported to the current user (`auth/`), which reads
 * it again; the call still fails with its error.
 */
export async function apiRequest(method: Method, path: string, options: Options = {}): Promise<unknown> {
  const token = await apiToken();
  if (!token) {
    reportSessionRefused();
    throw new ApiError(401, "authentication_required");
  }
  return send(method, path, options, token);
}

/** Call to a public route of our API (discovery mode): no token, even when signed in. */
export function publicRequest(method: Method, path: string, options: Options = {}): Promise<unknown> {
  return send(method, path, options);
}

/**
 * Call to a public route that shows more to the right person (a quiz to its owner): sends the
 * token when signed in, nothing otherwise.
 */
export async function optionalRequest(method: Method, path: string, options: Options = {}): Promise<unknown> {
  return send(method, path, options, await apiToken());
}

async function send(method: Method, path: string, options: Options, token?: string): Promise<unknown> {
  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(options.body !== undefined && { "Content-Type": "application/json" }),
    },
    ...(options.body !== undefined && { body: JSON.stringify(options.body) }),
    ...(options.signal && { signal: options.signal }),
    ...(options.fresh && { cache: "reload" as const }),
  });
  if (!res.ok) {
    const body: unknown = await res.json().catch(() => undefined);
    const code = typeof body === "object" && body !== null && "error" in body ? String(body.error) : undefined;
    if (token && isSessionRefusal(res.status, code)) reportSessionRefused();
    throw new ApiError(res.status, code);
  }
  return res.status === 204 ? undefined : res.json();
}

export function apiGet(path: string, signal?: AbortSignal): Promise<unknown> {
  return apiRequest("GET", path, signal ? { signal } : {});
}
