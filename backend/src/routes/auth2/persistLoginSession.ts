import type { Request } from "express";
import type { TokenSet, UserinfoResponse } from "openid-client";
import type { OidcProfile } from "../auth/oidcProfile";
import { OIDC_PROFILES } from "../auth/oidcProfiles";

/**
 * Stores auth in the session after login. Regenerates the session id first to
 * mitigate session fixation (new session cookie issued on successful login).
 */
export async function persistLoginSession(input: {
  req: Request;
  tokenSet: TokenSet;
  userInfo: UserinfoResponse;
  profile: OidcProfile;
}): Promise<void> {
  const { req, tokenSet, userInfo, profile } = input;

  await new Promise<void>((resolve, reject) => {
    req.session.regenerate((regenerateError) => {
      if (regenerateError) {
        reject(regenerateError);
        return;
      }

      req.session.auth = {
        tokenSet,
        userInfo,
        oidcBinding: { profile, issuer: OIDC_PROFILES[profile].issuer, clientId: OIDC_PROFILES[profile].clientId },
      };
      req.session.oidcProfile = profile;

      req.session.save((saveError) => {
        if (saveError) {
          reject(saveError);
          return;
        }
        resolve();
      });
    });
  });
}
