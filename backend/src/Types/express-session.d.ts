import "express-session";
import type { TokenSet } from "openid-client";
import type { OidcProfile } from "../routes/auth/oidcProfile";

declare module "express-session" {
  interface SessionData {
    oidcProfile?: OidcProfile;
    state?: string;
    nonce?: string;
    /** Relative path (+ query) to open after OIDC callback, e.g. /images?kind=point&... */
    afterLoginRedirect?: string;
    /** Validated path consumed by the SPA via /auth/me after callback (not used in res.redirect). */
    pendingClientPath?: string;
    auth?: {
      oidcBinding?: { profile: OidcProfile; issuer: string; clientId: string };
      tokenSet: TokenSet;
      userInfo: Record<string, any>;
    };
  }
}
