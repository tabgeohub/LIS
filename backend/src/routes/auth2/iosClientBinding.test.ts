import assert from "node:assert/strict";

process.env.KC_PUBLIC_ISSUER_URL = "https://identity.example/realms/test";
process.env.KC_PUBLIC_CLIENT_ID = "LIS_Client_tst";
process.env.KC_INTRANET_ISSUER_URL = "https://identity.example/realms/test";
process.env.KC_INTRANET_CLIENT_ID = "LIS_Client_tst_intranet";

async function run() {
  const cache = require("../auth/oidcClientCache");
  const selections: string[] = [];
  const payload = Buffer.from(JSON.stringify({
    iss: process.env.KC_PUBLIC_ISSUER_URL,
    azp: process.env.KC_PUBLIC_CLIENT_ID,
    sub: "fixture",
  })).toString("base64url");
  const accessToken = `header.${payload}.signature`;
  cache.getOrCreateOidcClient = async (profile: string) => {
    selections.push(profile);
    return {
      profile,
      client: {
        grant: async () => ({ access_token: accessToken, refresh_token: "fixture", expires_at: 1 }),
        userinfo: async () => ({ sub: "fixture" }),
        refresh: async () => ({ access_token: accessToken, refresh_token: "next", expires_at: Math.floor(Date.now() / 1000) + 1800 }),
      },
    };
  };
  const { authenticateLogin } = require("./loginFlow");
  const { authenticatePasswordCredentials } = require("./verifyCredentialsFlow");
  const { refreshSessionTokens } = require("../../helpers/auth/ensureFreshSessionHelpers");
  for (const login of [
    (req: any) => authenticateLogin(req, { username: "test", password: "test", otp: "123456" }),
    (req: any) => authenticatePasswordCredentials({ req, username: "test", password: "test" }),
  ]) {
    const req: any = {
      headers: { "x-lis-client": "ios", "x-forwarded-host": "api.intranet.example" },
      get: () => undefined,
      session: {
        oidcProfile: "intranet",
        regenerate(callback: (error?: Error) => void) {
          req.session = { save: (done: (error?: Error) => void) => done() };
          callback();
        },
      },
    };
    await login(req);
    assert.equal(req.session.auth.oidcBinding.profile, "public");
    req.session.oidcProfile = "intranet";
    delete req.headers["x-lis-client"];
    const renewed = await refreshSessionTokens(req, req.session);
    assert.ok("auth" in renewed);
    assert.deepEqual(selections.splice(0), ["public", "public"]);
    process.env.KC_PUBLIC_CLIENT_ID = "different";
    // The profile configuration is resolved at module initialization; use a different stored binding to model replica drift.
    req.session.auth.oidcBinding.clientId = "different";
    const drift = await refreshSessionTokens(req, req.session);
    assert.deepEqual(drift, { ok: false, reason: "temporarily_unavailable" });
    assert.deepEqual(selections, []);
  }
  console.log("iOS client binding tests passed");
}
run().catch(error => { console.error(error); process.exitCode = 1; });
