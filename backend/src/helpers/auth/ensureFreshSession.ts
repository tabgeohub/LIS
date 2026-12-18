import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import type { Request } from "express";
import { authVersion, CoordinatedSessionStore, type StoredSession } from "../session/coordinatedSessionStore";
import { logAuthSecurityEvent } from "../../routes/auth2/authSecurityLog";
import { revokeSessionRefreshToken } from "./endAuthenticatedSession";
import { accessTokenExpiresSoon, refreshSessionTokens } from "./ensureFreshSessionHelpers";
import type { EnsureFreshSessionResult } from "./ensureFreshSessionTypes";
import { withDeadline } from "./withDeadline";

export type { EnsureFreshSessionResult };

const unavailable = { ok: false, reason: "temporarily_unavailable" } as const;
const noSession = { ok: false, reason: "no_session" } as const;
const refreshLeaseMs = 30_000;
const waitForRefreshMs = 5_000;
const inFlightRefreshes = new WeakMap<CoordinatedSessionStore, Map<string, Promise<EnsureFreshSessionResult>>>();

function matchesLogin(stored: StoredSession, original: StoredSession): boolean {
  return stored.auth?.userInfo?.sub === original.auth?.userInfo?.sub &&
    stored.oidcProfile === original.oidcProfile;
}

function usableAfterPeerRefresh(stored: StoredSession, original: StoredSession): boolean {
  const token = stored.auth?.tokenSet;
  const previous = original.auth?.tokenSet;
  return Boolean(token?.access_token && token.expires_at && token.expires_at > Date.now() / 1000 &&
    (token.access_token !== previous?.access_token || token.expires_at !== previous?.expires_at ||
      token.refresh_token !== previous?.refresh_token));
}

async function coordinateRefresh(
  req: Request, store: CoordinatedSessionStore, original: StoredSession
): Promise<EnsureFreshSessionResult> {
  const id = req.sessionID;
  const owner = randomUUID();
  const waitUntil = Date.now() + waitForRefreshMs;
  let waitedForPeer = false;
  do {
    const current = await store.readSession(id);
    if (!current?.auth?.tokenSet?.access_token || !matchesLogin(current, original)) return noSession;
    if (!accessTokenExpiresSoon(current.auth.tokenSet.expires_at) || usableAfterPeerRefresh(current, original)) {
      return { ok: true, refreshed: true };
    }

    if (await store.storage.acquireRefresh(id, owner, refreshLeaseMs)) {
      try {
        // Read again after acquiring the lease. Redis may have handed it off
        // just after a peer renewed the token or logged out.
        const locked = await store.readSession(id);
        if (!locked?.auth?.tokenSet?.access_token || !matchesLogin(locked, original)) return noSession;
        if (!accessTokenExpiresSoon(locked.auth.tokenSet.expires_at) || usableAfterPeerRefresh(locked, original)) {
          return { ok: true, refreshed: true };
        }
        // A peer failed to obtain a usable token. Let the current requests
        // finish before a new request tries the provider again.
        if (waitedForPeer) return unavailable;

        const result = await refreshSessionTokens(req, locked);
        if ("reason" in result && result.reason === "temporarily_unavailable") return result;

        if (await store.commitAuth(id, owner, authVersion(locked), "auth" in result ? result.auth : undefined)) {
          return "auth" in result ? { ok: true, refreshed: true } : result;
        }

        if (await store.readSession(id)) return unavailable;
        if ("auth" in result && result.auth.tokenSet.refresh_token !== locked.auth.tokenSet.refresh_token) {
          void revokeSessionRefreshToken(req, { ...locked, auth: result.auth });
        }
        return noSession;
      } finally {
        await store.storage.releaseRefresh(id, owner).catch(() => {
          logAuthSecurityEvent({ event: "auth2.refresh.lease_release_unavailable", req });
        });
      }
    }
    waitedForPeer = true;
    await delay(50);
  } while (Date.now() < waitUntil);
  return unavailable;
}

async function reloadAfterRefresh(req: Request, store: CoordinatedSessionStore): Promise<EnsureFreshSessionResult> {
  const original = req.session;
  await new Promise<void>((resolve, reject) => {
    original.reload(error => error ? reject(error) : resolve());
  }).catch(async error => {
    if (await store.readSession(req.sessionID)) throw error;
    delete (req as Partial<Request>).session;
  });
  const auth = req.session?.auth;
  if (!auth?.tokenSet.access_token || !matchesLogin(req.session, original)) return noSession;
  const expiresAt = auth.tokenSet.expires_at;
  if (typeof expiresAt !== "number" || !Number.isFinite(expiresAt) || expiresAt <= Date.now() / 1000) return unavailable;
  return { ok: true, refreshed: true };
}

export async function ensureFreshSession(req: Request): Promise<EnsureFreshSessionResult> {
  const auth = req.session?.auth;
  if (!auth?.tokenSet?.access_token) return noSession;
  if (!accessTokenExpiresSoon(auth.tokenSet.expires_at)) return { ok: true, refreshed: false };

  const store = req.sessionStore;
  if (!(store instanceof CoordinatedSessionStore)) return unavailable;
  const id = req.sessionID;
  let pending = inFlightRefreshes.get(store);
  if (!pending) {
    pending = new Map();
    inFlightRefreshes.set(store, pending);
  }

  let refresh = pending.get(id);
  const joiningPeer = Boolean(refresh);
  if (!refresh) {
    const active = pending;
    refresh = coordinateRefresh(req, store, req.session).finally(() => active.delete(id));
    active.set(id, refresh);
  }
  try {
    const result = await withDeadline(() => refresh, joiningPeer ? waitForRefreshMs : refreshLeaseMs);
    if (!result.ok) {
      if (result.reason === "no_session") delete (req as Partial<Request>).session;
      return result;
    }
    return await reloadAfterRefresh(req, store);
  } catch {
    logAuthSecurityEvent({ event: "auth2.refresh.coordination_unavailable", req });
    return unavailable;
  }
}
