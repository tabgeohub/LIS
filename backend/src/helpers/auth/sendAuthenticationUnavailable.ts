import type { Response } from "express";

export function sendAuthenticationUnavailable(res: Response, retryAfterSeconds?: number) {
  res.set("Cache-Control", "no-store");
  if (retryAfterSeconds !== undefined) res.set("Retry-After", String(retryAfterSeconds));
  return res.status(503).json({
    code: "AUTH_TEMPORARILY_UNAVAILABLE",
    message: "Authentication is temporarily unavailable",
  });
}
