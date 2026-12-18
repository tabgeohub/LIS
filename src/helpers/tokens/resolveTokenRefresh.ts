import type { TokenResult } from "./fetchAndRegisterArcGisToken";

export async function resolveTokenRefresh(
  getToken: () => Promise<TokenResult>,
  checkSession: () => Promise<{ status: number; retryAfterSeconds?: number }>,
  isCurrent: () => boolean
): Promise<TokenResult | { kind: "cancelled" }> {
  let result = await getToken();
  if (!isCurrent()) return { kind: "cancelled" };
  if (result.kind !== "unauthorized") return result;
  try {
    const { status, retryAfterSeconds } = await checkSession();
    if (!isCurrent()) return { kind: "cancelled" };
    if (status === 401) return { kind: "unauthorized" };
    if (status === 403) return { kind: "forbidden" };
    if (status < 200 || status >= 300) return { kind: "unavailable", retryAfterSeconds };
    result = await getToken();
    if (!isCurrent()) return { kind: "cancelled" };
    return result.kind === "unauthorized" ? { kind: "unavailable" } : result;
  } catch {
    return isCurrent() ? { kind: "unavailable" } : { kind: "cancelled" };
  }
}
