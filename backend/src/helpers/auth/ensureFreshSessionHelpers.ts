import type { Request } from "express";
import type { SessionData } from "express-session";
import { withDeadline } from "./withDeadline";
import { getOidcClientFor } from "../../routes/auth/oidc";
import { logAuthSecurityEvent } from "../../routes/auth2/authSecurityLog";
import { decodeJwtPayload } from "../../routes/auth/jwt";
import { OIDC_PROFILES } from "../../routes/auth/oidcProfiles";
import type { TokenSet } from "openid-client";
import type { EnsureFreshSessionResult } from "./ensureFreshSessionTypes";

export function getRefreshThresholdSec(): number {
  const parsed = parseInt(process.env.AUTH_REFRESH_THRESHOLD_SEC || "60", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 60;
}

export function accessTokenExpiresSoon(expiresAtSec: number | undefined): boolean {
  if (typeof expiresAtSec !== "number" || !Number.isFinite(expiresAtSec)) return true;
  const nowSec = Math.floor(Date.now() / 1000);
  return expiresAtSec - nowSec <= getRefreshThresholdSec();
}

function validateRefreshedToken(previous: TokenSet, refreshed: TokenSet): void {
  const expiresAt = refreshed.expires_at;
  if (!refreshed.access_token || typeof expiresAt !== "number" ||
      !Number.isFinite(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) {
    throw new Error("Invalid refresh response");
  }

  // These claims come from tokens obtained directly from the configured issuer.
  const claims = (token: string) => decodeJwtPayload<{ iss?: string; sub?: string }>(token);
  const previousClaims = claims(previous.access_token ?? "");
  const refreshedClaims = claims(refreshed.access_token);
  if ((previousClaims?.iss && previousClaims.iss !== refreshedClaims?.iss) ||
      (previousClaims?.sub && previousClaims.sub !== refreshedClaims?.sub)) {
    throw new Error("Refreshed token identity changed");
  }
}

type RefreshFailure = Extract<EnsureFreshSessionResult, { ok: false }>;
type RefreshResult = { auth: NonNullable<SessionData["auth"]> } | RefreshFailure;

export async function refreshSessionTokens(req: Request, stored: SessionData): Promise<RefreshResult> {
  const auth = stored.auth;
  const refreshToken = auth?.tokenSet?.refresh_token;

  if (!auth || !refreshToken) {
    return { ok: false, reason: "no_refresh_token" };
  }

  const binding = auth.oidcBinding;
  if (binding && (OIDC_PROFILES[binding.profile].issuer !== binding.issuer || OIDC_PROFILES[binding.profile].clientId !== binding.clientId)) {
    return { ok: false, reason: "temporarily_unavailable" };
  }
  const claims = decodeJwtPayload<{ iss?: string; azp?: string }>(auth.tokenSet.access_token ?? "");
  if (!binding && (!stored.oidcProfile || !claims?.iss || !claims.azp || OIDC_PROFILES[stored.oidcProfile].issuer !== claims.iss || OIDC_PROFILES[stored.oidcProfile].clientId !== claims.azp)) {
    return { ok: false, reason: "no_refresh_token" };
  }

  // Discovery/configuration can also return OAuth errors. Only a rejection from
  // the refresh grant itself establishes that this credential cannot be used.
  let requestingGrant = false;
  try {
    const refreshed = await withDeadline(async () => {
      const { client } = await getOidcClientFor({ session: { ...stored, oidcProfile: binding?.profile ?? stored.oidcProfile }, get: req.get.bind(req), headers: req.headers });
      requestingGrant = true;
      return client.refresh(refreshToken);
    }, 20_000);
    requestingGrant = false;
    validateRefreshedToken(auth.tokenSet, refreshed);
    if (!refreshed.refresh_token) refreshed.refresh_token = refreshToken;
    return { auth: { ...auth, tokenSet: refreshed } };
  } catch (error) {
    const failure = error as { error?: unknown; response?: {
      statusCode?: number;
      headers?: { "retry-after"?: string };
    } } | null;
    const status = failure?.response?.statusCode;
    const invalidGrant = requestingGrant && failure?.error === "invalid_grant" &&
      (status === undefined || status === 400);
    logAuthSecurityEvent({
      event: "auth2.refresh.failed",
      meta: { reason: invalidGrant ? "invalid_grant" : "temporarily_unavailable" },
      req,
    });
    if (invalidGrant) {
      return { ok: false, reason: "invalid_grant" };
    }
    const retryAfter = failure?.response?.headers?.["retry-after"];
    const retryAfterSeconds = typeof retryAfter === "string" && /^\d{1,6}$/.test(retryAfter)
      ? Math.min(60, Number(retryAfter))
      : undefined;
    return { ok: false, reason: "temporarily_unavailable", retryAfterSeconds };
  }
}
