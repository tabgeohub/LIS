import esriId from "@arcgis/core/identity/IdentityManager";

export type TokenResult =
  | { kind: "ready" }
  | { kind: "unauthorized" }
  | { kind: "forbidden" }
  | { kind: "unavailable"; retryAfterSeconds?: number };

export async function fetchAndRegisterArcGisToken(
  tokenEndpoint: string,
  servers: string[],
  signal?: AbortSignal
): Promise<TokenResult> {
  try {
    const res = await fetch(tokenEndpoint, { credentials: "include", signal });
    if (res.status === 401) return { kind: "unauthorized" };
    if (res.status === 403) return { kind: "forbidden" };
    if (!res.ok) {
      const header = res.headers.get("Retry-After");
      const seconds = header && /^\d+$/.test(header) ? Number(header) : undefined;
      return { kind: "unavailable", retryAfterSeconds: seconds };
    }
    const data = await res.json() as { access_token?: unknown };
    if (typeof data.access_token !== "string" || !data.access_token || signal?.aborted) {
      return { kind: "unavailable" };
    }
    const token = data.access_token;
    Array.from(new Set(servers.map((value) => value.replace(/\/+$/, "")))).forEach((server) => {
      esriId.registerToken({ server, token });
    });
    localStorage.setItem("credential_token", token);
    localStorage.setItem("credential_server", servers[0]);
    return { kind: "ready" };
  } catch {
    return { kind: "unavailable" };
  }
}

export function clearArcGisCredentials() {
  esriId.destroyCredentials();
  localStorage.removeItem("credential_token");
  localStorage.removeItem("credential_server");
}
