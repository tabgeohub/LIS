import type { Request, Response } from "express";
import type { SessionData } from "express-session";
import { getOidcClientFor } from "../../routes/auth/oidc";
import { logAuthSecurityEvent } from "../../routes/auth2/authSecurityLog";
import { CoordinatedSessionStore } from "../session/coordinatedSessionStore";
import { withDeadline } from "./withDeadline";
import { OIDC_PROFILES } from "../../routes/auth/oidcProfiles";
import { decodeJwtPayload } from "../../routes/auth/jwt";

export async function revokeSessionRefreshToken(req: Request, session: SessionData): Promise<void> {
  const token = session.auth?.tokenSet?.refresh_token;
  if (!token) return;
  const binding = session.auth?.oidcBinding;
  if (binding && (OIDC_PROFILES[binding.profile].issuer !== binding.issuer || OIDC_PROFILES[binding.profile].clientId !== binding.clientId)) return;
  if (!binding) {
    const claims = decodeJwtPayload<{ iss?: string; azp?: string }>(session.auth?.tokenSet.access_token ?? "");
    const profile = session.oidcProfile;
    if (!profile || !claims?.iss || !claims.azp ||
        OIDC_PROFILES[profile].issuer !== claims.iss || OIDC_PROFILES[profile].clientId !== claims.azp) return;
  }
  try {
    await withDeadline(async () => {
      const { client } = await getOidcClientFor({ session: { ...session, oidcProfile: binding?.profile ?? session.oidcProfile }, get: req.get.bind(req), headers: req.headers });
      await client.revoke(token, "refresh_token");
    }, 3_000);
  } catch {
    logAuthSecurityEvent({ event: "auth2.logout.revocation_unavailable", req });
  }
}

export async function endAuthenticatedSession(req: Request, res: Response): Promise<void> {
  const { path, domain, secure, httpOnly, sameSite } = req.session.cookie;
  res.clearCookie("lis.sid", {
    path, domain, secure: secure === "auto" ? req.secure : secure, httpOnly, sameSite,
  });
  res.set("Cache-Control", "no-store");

  const store = req.sessionStore;
  if (!(store instanceof CoordinatedSessionStore)) throw new Error("Session store is unavailable");

  // Detach from Express before waiting on Redis or Keycloak. Deletion and
  // refresh commits are atomic at the store, so a late commit cannot restore it.
  delete (req as Partial<Request>).session;
  const ended = await withDeadline(() => store.takeSession(req.sessionID), 5_000);
  if (ended) await revokeSessionRefreshToken(req, ended);
}
