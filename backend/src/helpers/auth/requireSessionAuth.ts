import type { RequestHandler, Response } from "express";
import { ensureFreshSession } from "./ensureFreshSession";
import { sendAuthenticationUnavailable } from "./sendAuthenticationUnavailable";

export function requireSessionAuthWithError(onUnauthorized: (res: Response) => void): RequestHandler {
  return async (req, res, next) => {
    const result = await ensureFreshSession(req);

    if (!result.ok && result.reason === "temporarily_unavailable") {
      sendAuthenticationUnavailable(res, result.retryAfterSeconds);
      return;
    }

    if (!result.ok || !req.session?.auth?.tokenSet?.access_token) {
      res.set("Cache-Control", "no-store");
      if (!["GET", "HEAD", "OPTIONS"].includes(req.method)) {
        res.set("X-LIS-Auth-Rejected-Before-Handler", "1");
      }
      onUnauthorized(res);
      return;
    }

    next();
  };
}

export const requireSessionAuth = requireSessionAuthWithError((res) => {
  res.status(401).json({ message: "Authentication required" });
});
