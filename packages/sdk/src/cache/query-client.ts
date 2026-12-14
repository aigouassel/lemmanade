import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "../api-error.ts";
import { keys } from "./keys.ts";

/** Public data stays fresh as long as the API lets browsers cache it (max-age=300). */
export const PUBLIC_STALE_MS = 5 * 60_000;

/**
 * Whether a failed request is worth a second try: a server or network failure may pass, a
 * 4xx answer (missing, refused, invalid) will not. One retry at most.
 */
export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (error instanceof ApiError && error.status < 500) return false;
  return failureCount < 1;
}

export function createQueryClient(): QueryClient {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        // Account data: shown at once from the cache, then revalidated on every visit.
        staleTime: 0,
        retry: shouldRetry,
      },
    },
  });
  client.setQueryDefaults(keys.public, { staleTime: PUBLIC_STALE_MS });
  return client;
}
