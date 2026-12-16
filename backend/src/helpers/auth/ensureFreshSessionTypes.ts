export type EnsureFreshSessionResult =
  | { ok: true; refreshed: boolean }
  | { ok: false; reason: "no_session" | "no_refresh_token" | "invalid_grant" }
  | { ok: false; reason: "temporarily_unavailable"; retryAfterSeconds?: number };
