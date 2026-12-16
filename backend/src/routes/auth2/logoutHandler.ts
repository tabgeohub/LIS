import type { RequestHandler } from "express";
import { endAuthenticatedSession } from "../../helpers/auth/endAuthenticatedSession";
import { sendAuthenticationUnavailable } from "../../helpers/auth/sendAuthenticationUnavailable";
import { logAuthSecurityEvent } from "./authSecurityLog";

export const logoutHandler: RequestHandler = async (req, res) => {
  try {
    await endAuthenticatedSession(req, res);
    logAuthSecurityEvent({ event: "auth2.logout.success", req });
    res.json({ success: true });
  } catch {
    logAuthSecurityEvent({ event: "auth2.logout.store_unavailable", req });
    sendAuthenticationUnavailable(res);
  }
};
