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

/** Authenticated GET to our API: adds the Neon Auth JWT as `Authorization: Bearer`. */
export async function apiGet(path: string, signal?: AbortSignal): Promise<unknown> {
  const token = await apiToken();
  if (!token) throw new ApiError(401, "authentication_required");

  const res = await fetch(`/api${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    ...(signal && { signal }),
  });
  if (!res.ok) {
    const body: unknown = await res.json().catch(() => undefined);
    const code = typeof body === "object" && body !== null && "error" in body ? String(body.error) : undefined;
    throw new ApiError(res.status, code);
  }
  return res.json();
}
