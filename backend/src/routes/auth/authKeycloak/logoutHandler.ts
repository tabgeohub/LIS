import type { RequestHandler } from "express";
import { endAuthenticatedSession } from "../../../helpers/auth/endAuthenticatedSession";
import { sendAuthenticationUnavailable } from "../../../helpers/auth/sendAuthenticationUnavailable";
import { logAuthSecurityEvent } from "../../auth2/authSecurityLog";

function resolveLogoutRedirect(origin?: string): string {
  const frontend = origin?.includes(".intranet.")
    ? process.env.INTRANET_FRONTEND_URL
    : process.env.PUBLIC_FRONTEND_URL;
  return frontend || "/";
}

export const logoutHandler: RequestHandler = async (req, res) => {
  try {
    await endAuthenticatedSession(req, res);
    res.json({ redirect: resolveLogoutRedirect(req.headers.origin) });
  } catch {
    logAuthSecurityEvent({ event: "auth.logout.store_unavailable", req });
    sendAuthenticationUnavailable(res);
  }
};
