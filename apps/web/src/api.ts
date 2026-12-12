import { apiToken } from "./auth/client.ts";

/** An API failure: HTTP status plus the API's error code, when it sent one. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string | undefined,
  ) {
    super(code ?? `HTTP ${status}`);
  }
}

type Method = "GET" | "POST" | "PUT" | "DELETE";

type Options = { body?: unknown; signal?: AbortSignal };

/**
 * Authenticated call to our API: adds the Neon Auth JWT as `Authorization: Bearer`, sends
 * `body` as JSON, and returns the parsed JSON (or `undefined` for 204 No Content).
 */
export async function apiRequest(method: Method, path: string, options: Options = {}): Promise<unknown> {
  const token = await apiToken();
  if (!token) throw new ApiError(401, "authentication_required");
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
  });
  if (!res.ok) {
    const body: unknown = await res.json().catch(() => undefined);
    const code = typeof body === "object" && body !== null && "error" in body ? String(body.error) : undefined;
    throw new ApiError(res.status, code);
  }
  return res.status === 204 ? undefined : res.json();
}

export function apiGet(path: string, signal?: AbortSignal): Promise<unknown> {
  return apiRequest("GET", path, signal ? { signal } : {});
}
