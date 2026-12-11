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

/**
 * Authenticated call to our API: adds the Neon Auth JWT as `Authorization: Bearer`, sends
 * `body` as JSON, and returns the parsed JSON (or `undefined` for 204 No Content).
 */
export async function apiRequest(
  method: Method,
  path: string,
  options: { body?: unknown; signal?: AbortSignal } = {},
): Promise<unknown> {
  const token = await apiToken();
  if (!token) throw new ApiError(401, "authentication_required");

  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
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
