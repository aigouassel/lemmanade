import { jetonApi } from "./auth/client.ts";

export class ErreurApi extends Error {
  constructor(
    readonly statut: number,
    message: string,
  ) {
    super(message);
  }
}

/** GET authentifié vers notre API : ajoute le JWT Neon Auth en `Authorization: Bearer`. */
export async function apiGet(chemin: string, signal?: AbortSignal): Promise<unknown> {
  const jeton = await jetonApi();
  if (!jeton) throw new ErreurApi(401, "Session absente");

  const res = await fetch(`/api${chemin}`, {
    headers: { Authorization: `Bearer ${jeton}` },
    ...(signal && { signal }),
  });
  if (!res.ok) throw new ErreurApi(res.status, `HTTP ${res.status}`);
  return res.json();
}
