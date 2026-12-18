import assert from "assert";
import http, { type IncomingHttpHeaders, type Server } from "http";
import express from "express";
import session from "express-session";
import { createClient } from "redis";
import { randomUUID } from "node:crypto";
import { CoordinatedSessionStore } from "../../helpers/session/coordinatedSessionStore";
import { MemorySessionStorage } from "../../helpers/session/memorySessionStorage";
import { RedisSessionStorage } from "../../helpers/session/redisSessionStorage";

type HttpResult = {
  statusCode: number;
  headers: IncomingHttpHeaders;
  body: Record<string, unknown>;
};

type RequestInput = {
  method?: "GET" | "POST";
  path: string;
  body?: Record<string, unknown>;
  cookie?: string;
  client?: string;
  origin?: string;
};

function jwt(roles: string[], expiresAt: number, subject = "fixture-subject"): string {
  const payload = Buffer.from(
    JSON.stringify({ realm_access: { roles }, exp: expiresAt, sub: subject })
  ).toString("base64url");
  return `fixture.${payload}.signature`;
}

function listen(app: express.Express): Promise<Server> {
  return new Promise((resolve, reject) => {
    const server = app.listen(0, "127.0.0.1", () => resolve(server));
    server.once("error", reject);
  });
}

function close(server: Server): Promise<void> {
  return new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
}

function request(server: Server, input: RequestInput): Promise<HttpResult> {
  const address = server.address();
  assert(address && typeof address !== "string");
  const encoded = input.body ? JSON.stringify(input.body) : undefined;
  const headers: http.OutgoingHttpHeaders = {
    ...(input.client ? { "x-lis-client": input.client } : {}),
    ...(input.cookie ? { cookie: input.cookie } : {}),
    ...(input.origin ? { origin: input.origin } : {}),
    ...(encoded
      ? {
          "content-type": "application/json",
          "content-length": Buffer.byteLength(encoded),
        }
      : {}),
  };

  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        host: "127.0.0.1",
        port: address.port,
        path: input.path,
        method: input.method ?? "POST",
        headers,
      },
      (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk: string) => (body += chunk));
        res.on("end", () =>
          resolve({
            statusCode: res.statusCode ?? 0,
            headers: res.headers,
            body: body && res.headers["content-type"]?.includes("application/json") ? JSON.parse(body) : {},
          })
        );
      }
    );
    req.once("error", reject);
    if (encoded) req.write(encoded);
    req.end();
  });
}

function sessionCookie(result: HttpResult): string {
  const raw = result.headers["set-cookie"];
  assert(raw && raw.length > 0, "expected a session cookie");
  return raw[0].split(";", 1)[0];
}

function deferred() {
  let resolve!: () => void;
  const promise = new Promise<void>(done => { resolve = done; });
  return { promise, resolve };
}

async function run() {
  process.env.AUTH2_REQUIRE_CLIENT_HEADER = "true";
  process.env.AUTH2_RATE_LIMIT_STORE = "memory";
  process.env.AUTH2_VERIFY_RATE_LIMIT_MAX = "2";
  process.env.AUTH2_LOGIN_RATE_LIMIT_MAX = "5";
  process.env.AUTH_REFRESH_THRESHOLD_SEC = "60";
  process.env.NODE_ENV = "test";
  process.env.PUBLIC_FRONTEND_URL = "https://web.example.invalid/";
  process.env.INTRANET_FRONTEND_URL = "https://web.intranet.example.invalid/";
  process.env.INTRANET_APP_BASE_URL = "https://api.intranet.example.invalid";

  // Mock every external dependency before loading the handlers. The router,
  // sessions, validation, rate limiting and error mapping remain real.
  const oidc = require("../auth/oidc") as {
    getOidcClientFor: (req: unknown) => unknown;
  };
  const lookup = require("./keycloakUserLookup") as {
    lookupKeycloakUser: (req: unknown, username: string) => unknown;
  };
  const identity = require("./authIdentity") as {
    resolveAuthenticatedIdentity: (input: any) => Promise<unknown>;
  };
  const resolveIdentity = identity.resolveAuthenticatedIdentity;

  let refreshCount = 0;
  let failRefresh = false;
  let pauseRefresh: { started: ReturnType<typeof deferred>; finish: ReturnType<typeof deferred> } | undefined;
  const revokedTokens: string[] = [];
  let revokeCount = 0;
  const expired = Math.floor(Date.now() / 1000) - 1;
  const fresh = Math.floor(Date.now() / 1000) + 3600;
  const userInfoForToken = new Map<string, Record<string, string>>();

  const tokenFor = (username: string, roles: string[], expiresAt: number) => {
    const accessToken = jwt(roles, expiresAt, username);
    userInfoForToken.set(accessToken, {
      ...(username === "missing-subject" ? {} : { sub: `keycloak-${username}` }),
      preferred_username: username,
      name: `Fixture ${username}`,
      email: `${username}@example.invalid`,
    });
    return {
      access_token: accessToken,
      refresh_token: `refresh-${username}`,
      expires_at: expiresAt,
      claims: () => ({ realm_access: { roles } }),
    };
  };

  const mockClient = {
    authorizationUrl(params: { state: string }) {
      const url = new URL("https://identity.example.invalid/authorize");
      url.searchParams.set("state", params.state);
      return url.href;
    },
    callbackParams(req: express.Request) {
      return { state: req.query.state, code: req.query.code };
    },
    async callback(
      _url: string, params: { state: string; code: string },
      checks: { nonce: string; state: string }
    ) {
      assert(checks.nonce);
      assert.equal(params.state, checks.state);
      assert.equal(params.code, "fixture-code");
      return tokenFor("browser-user", ["RWS FIXTURE"], fresh);
    },
    async grant(params: Record<string, string>) {
      const username = params.username;
      if (username === "otp-user") {
        if (!params.otp) {
          throw { error: "invalid_grant", error_description: "OTP required" };
        }
        if (params.otp === "000000") {
          throw { error: "invalid_grant", error_description: "Invalid OTP" };
        }
        if (params.otp === "999999") {
          throw { error: "invalid_grant", error_description: "OTP expired" };
        }
        if (params.password !== "correct" || params.otp !== "123456") {
          throw { error: "invalid_grant", error_description: "Invalid user credentials" };
        }
        return tokenFor(username, ["RWS FIXTURE"], expired);
      }
      if (username === "fixture-user" && params.password === "correct") {
        return tokenFor(username, ["RWS FIXTURE"], expired);
      }
      if (username === "admin-user" && params.password === "correct") {
        return tokenFor(username, ["admin"], fresh);
      }
      if (username === "unlinked" && params.password === "correct") {
        return tokenFor(username, ["RWS FIXTURE"], fresh);
      }
      if (username === "missing-subject" && params.password === "correct") {
        return tokenFor(username, ["RWS FIXTURE"], fresh);
      }
      if (["expired-session", "race-web", "race-desktop"].includes(username) && params.password === "correct") {
        return tokenFor(username, ["RWS FIXTURE"], expired);
      }
      throw { error: "invalid_grant", error_description: "Invalid credentials" };
    },
    async userinfo(accessToken: string) {
      return userInfoForToken.get(accessToken) ?? {};
    },
    async refresh(refreshToken: string) {
      refreshCount += 1;
      if (failRefresh) {
        throw { error: "temporarily_unavailable", response: { statusCode: 503, headers: { "retry-after": "120" } } };
      }
      if (refreshToken === "refresh-expired-session") {
        throw { error: "invalid_grant", response: { statusCode: 400 } };
      }
      const gate = pauseRefresh;
      if (gate) {
        gate.started.resolve();
        await gate.finish.promise;
      }
      const username = refreshToken.replace("refresh-", "");
      return { ...tokenFor(username, ["RWS FIXTURE"], fresh), refresh_token: "rotated-" + username };
    },
    async revoke(refreshToken: string, _hint: string) {
      revokeCount += 1;
      revokedTokens.push(refreshToken);
    },
  };

  oidc.getOidcClientFor = async () => ({
    client: mockClient, profile: "intranet", appBaseUrl: process.env.INTRANET_APP_BASE_URL,
  });
  const clientCache = require("../auth/oidcClientCache") as {
    getOrCreateOidcClient: (profile: string) => unknown;
  };
  clientCache.getOrCreateOidcClient = async (profile: string) => {
    assert.equal(profile, "public");
    return { client: mockClient, profile, appBaseUrl: process.env.INTRANET_APP_BASE_URL };
  };
  lookup.lookupKeycloakUser = async (_req: unknown, username: string) => {
    if (username === "otp-user") return { ok: true, userId: "keycloak-otp", hasOtp: true };
    if (["fixture-user", "admin-user", "unlinked", "missing-subject", "expired-session", "limited"].includes(username)) {
      return { ok: true, userId: `keycloak-${username}`, hasOtp: false };
    }
    return { ok: false, reason: "not_found" };
  };

  const { createAuth2Router } = require("./index") as {
    createAuth2Router: () => Promise<express.Router>;
  };
  const { requireSessionAuth } = require("../../helpers/auth/requireSessionAuth") as {
    requireSessionAuth: express.RequestHandler;
  };

  const redisUrl = process.env.LIS_TEST_REDIS_URL;
  const redis = redisUrl ? createClient({ url: redisUrl }) : undefined;
  if (redis) await redis.connect();
  const memory = new MemorySessionStorage();
  const prefix = "lis:auth-contract:" + randomUUID() + ":";
  const staleSave = {
    rotation: { started: deferred(), finish: deferred() },
    logout: { started: deferred(), finish: deferred() },
  };
  const peerObservedLock = deferred();
  const browserAuth = require("../auth/authKeycloak").default as express.Router;

  async function createWorker(isPeer = false) {
    const app = express();
    app.use(express.json());
    const storage = redis ? new RedisSessionStorage(redis, prefix) : memory;
    if (isPeer) {
      const acquire = storage.acquireRefresh.bind(storage);
      storage.acquireRefresh = async (...args) => {
        const acquired = await acquire(...args);
        if (!acquired) peerObservedLock.resolve();
        return acquired;
      };
    }
    const store = new CoordinatedSessionStore(storage, 60_000);
    app.use(session({
      name: "lis.sid",
      secret: "auth2-ios-contract-test-secret",
      store,
      resave: false,
      saveUninitialized: false,
      rolling: true,
      cookie: { httpOnly: true, maxAge: 60_000 },
    }));
    app.use("/auth", browserAuth);
    app.use("/auth2", await createAuth2Router());
    app.all("/protected", requireSessionAuth, (_req, res) => res.json({ ok: true }));
    app.get("/stored-profile", (req, res) => res.json({ profile: req.session.oidcProfile }));
    app.post("/late-session-save/:case", async (req, res) => {
      const gate = req.params.case === "rotation" ? staleSave.rotation : staleSave.logout;
      gate.started.resolve();
      await gate.finish.promise;
      req.session.pendingClientPath = "/dashboard";
      res.json({ ok: true });
    });
    return listen(app);
  }

  const server = await createWorker();
  const peer = await createWorker(true);
  try {
    const missingHeader = await request(server, {
      path: "/auth2/login",
      body: { username: "fixture-user", password: "correct" },
    });
    assert.equal(missingHeader.statusCode, 403);
    assert.equal(missingHeader.body.code, "CLIENT_HEADER_REQUIRED");

    const wrongHeader = await request(server, {
      path: "/auth2/login",
      client: "android",
      body: { username: "fixture-user", password: "correct" },
    });
    assert.equal(wrongHeader.statusCode, 403);
    assert.equal(wrongHeader.body.code, "CLIENT_HEADER_REQUIRED");

    const desktopLogin = await request(server, {
      path: "/auth2/login",
      client: "desktop",
      body: { username: "fixture-user", password: "correct" },
    });
    assert.equal(desktopLogin.statusCode, 200);
    assert.equal(desktopLogin.body.identity, undefined);

    const adminLogin = await request(server, {
      path: "/auth2/login",
      client: "ios",
      body: { username: "admin-user", password: "correct" },
    });
    assert.equal(adminLogin.statusCode, 200);
    assert.equal(adminLogin.body.identity, undefined);

    const otpChallenge = await request(server, {
      path: "/auth2/verify-credentials",
      client: "ios",
      body: { username: "otp-user", password: "anything" },
    });
    assert.equal(otpChallenge.statusCode, 200);
    assert.equal(otpChallenge.body.status, "otp_required");
    assert.equal(otpChallenge.headers["set-cookie"], undefined);

    for (const otp of ["000000", "999999"]) {
      const otpFailure = await request(server, {
        path: "/auth2/login",
        client: "ios",
        body: { username: "otp-user", password: "correct", otp },
      });
      assert.equal(otpFailure.statusCode, 401);
      assert.equal(otpFailure.body.code, "INVALID_OTP");
      assert.equal(otpFailure.headers["set-cookie"], undefined);
    }

    const otpLogin = await request(server, {
      path: "/auth2/login",
      client: "ios",
      body: { username: "otp-user", password: "correct", otp: "123456" },
    });
    assert.equal(otpLogin.statusCode, 200);
    assert.equal(otpLogin.body.identity, undefined);

    const iosLogin = await request(server, {
      path: "/auth2/login",
      client: "ios",
      body: { username: "fixture-user", password: "correct" },
    });
    assert.equal(iosLogin.statusCode, 200);
    assert.equal(iosLogin.body.identity, undefined);
    const cookie = sessionCookie(iosLogin);
    for (const login of [otpLogin, iosLogin]) {
      const profile = await request(server, { method: "GET", path: "/stored-profile", cookie: sessionCookie(login) });
      assert.equal(profile.body.profile, login === desktopLogin ? "intranet" : "public");
    }

    failRefresh = true;
    const unavailable = await request(server, { method: "GET", path: "/auth2/me", client: "desktop", cookie });
    assert.equal(unavailable.statusCode, 503);
    assert.equal(unavailable.body.code, "AUTH_TEMPORARILY_UNAVAILABLE");
    assert.equal(unavailable.body.authenticated, undefined);
    assert.equal(unavailable.headers["retry-after"], "60");

    const blockedWrite = await request(server, { path: "/protected", cookie });
    assert.equal(blockedWrite.statusCode, 503);
    assert.equal(blockedWrite.headers["x-lis-auth-rejected-before-handler"], undefined);
    failRefresh = false;

    const lateRotationSave = request(server, { path: "/late-session-save/rotation", cookie });
    await staleSave.rotation.started.promise;
    const rotationGate = { started: deferred(), finish: deferred() };
    pauseRefresh = rotationGate;
    const iosRefresh = request(server, { method: "GET", path: "/auth2/me", client: "ios", cookie });
    await rotationGate.started.promise;
    const desktopRefresh = request(peer, { method: "GET", path: "/auth2/me", client: "desktop", cookie });
    const webRefresh = request(peer, { method: "GET", path: "/protected", cookie });
    await peerObservedLock.promise;
    rotationGate.finish.resolve();
    const [me, desktopDuringRefresh, webDuringRefresh] = await Promise.all([iosRefresh, desktopRefresh, webRefresh]);
    pauseRefresh = undefined;
    staleSave.rotation.finish.resolve();
    assert.equal((await lateRotationSave).statusCode, 200);
    assert.equal(desktopDuringRefresh.statusCode, 200);
    assert.equal(webDuringRefresh.statusCode, 200);
    assert.deepEqual(desktopDuringRefresh.body.roles, me.body.roles);
    assert.equal(me.statusCode, 200);
    assert.equal(me.body.identity, undefined);
    assert.equal((me.body.user as { sub?: string }).sub, "keycloak-fixture-user");
    assert.deepEqual((me.body.roles as { realm?: string[] }).realm, ["RWS FIXTURE"]);
    assert.equal(refreshCount, 3, "the original session can refresh after two transient failures");

    const webMe = await request(server, { method: "GET", path: "/auth/me", cookie });
    assert.equal(webMe.statusCode, 200);
    assert.equal((webMe.body.user as { sub?: string }).sub, "keycloak-fixture-user");
    assert.deepEqual((webMe.body.roles as { realm?: string[] }).realm, ["RWS FIXTURE"]);

    const desktopMe = await request(server, { method: "GET", path: "/auth2/me", client: "desktop", cookie });
    assert.equal(desktopMe.statusCode, 200);
    assert.equal(desktopMe.body.authenticated, true);
    assert.deepEqual(desktopMe.body.user, me.body.user);
    assert.deepEqual(desktopMe.body.roles, me.body.roles);
    assert.deepEqual(desktopMe.body.session, me.body.session);

    const protectedRequest = await request(server, {
      method: "GET",
      path: "/protected",
      cookie,
    });
    assert.equal(protectedRequest.statusCode, 200);
    assert.equal(protectedRequest.body.ok, true);
    assert.equal(refreshCount, 3, "the late Express save must preserve the already rotated token");

    const noSession = await request(server, {
      method: "GET",
      path: "/auth2/me",
      client: "ios",
    });
    assert.equal(noSession.statusCode, 401);
    assert.equal(noSession.body.authenticated, false);
    const unauthenticatedWrite = await request(server, { path: "/protected" });
    assert.equal(unauthenticatedWrite.statusCode, 401);
    assert.equal(unauthenticatedWrite.headers["x-lis-auth-rejected-before-handler"], "1");

    const expiredSessionLogin = await request(server, {
      path: "/auth2/login",
      client: "ios",
      body: { username: "expired-session", password: "correct" },
    });
    assert.equal(expiredSessionLogin.statusCode, 200);
    const expiredSession = await request(server, {
      method: "GET",
      path: "/auth2/me",
      client: "ios",
      cookie: sessionCookie(expiredSessionLogin),
    });
    assert.equal(expiredSession.statusCode, 401);
    assert.equal(expiredSession.body.authenticated, false);

    const invalidCredentials = await request(server, {
      path: "/auth2/login",
      client: "ios",
      body: { username: "fixture-user", password: "wrong" },
    });
    assert.equal(invalidCredentials.statusCode, 401);
    assert.equal(invalidCredentials.body.code, "INVALID_PASSWORD");
    assert.equal(invalidCredentials.headers["set-cookie"], undefined);

    const unlinked = await request(server, {
      path: "/auth2/login",
      client: "ios",
      body: { username: "unlinked", password: "correct" },
    });
    assert.equal(unlinked.statusCode, 200, "Keycloak-only account needs no database user");
    assert.equal(unlinked.body.identity, undefined);
    sessionCookie(unlinked);

    const keycloakOnlyVerify = await request(server, {
      path: "/auth2/verify-credentials", client: "ios",
      body: { username: "unlinked", password: "correct", subject: "forged-subject", is_admin: true },
    });
    assert.equal(keycloakOnlyVerify.statusCode, 200);
    assert.equal(keycloakOnlyVerify.body.identity, undefined);
    sessionCookie(keycloakOnlyVerify);

    process.env.AUTH2_REQUIRE_CLIENT_HEADER = "false";
    const websiteCompatible = await request(server, {
      path: "/auth2/login", body: { username: "fixture-user", password: "correct" },
    });
    process.env.AUTH2_REQUIRE_CLIENT_HEADER = "true";
    assert.equal(websiteCompatible.statusCode, 200);
    assert.equal(websiteCompatible.body.identity, undefined);

    const missingSubject = await request(server, {
      path: "/auth2/login", client: "ios",
      body: { username: "missing-subject", password: "correct" },
    });
    assert.equal(missingSubject.statusCode, 200);
    assert.equal(missingSubject.body.identity, undefined);

    for (let attempt = 0; attempt < 3; attempt += 1) {
      const limited = await request(server, {
        path: "/auth2/verify-credentials",
        client: "ios",
        body: { username: "limited", password: "wrong" },
      });
      if (attempt < 2) assert.equal(limited.statusCode, 401);
      else {
        assert.equal(limited.statusCode, 429);
        assert.equal(limited.body.code, "TOO_MANY_REQUESTS");
      }
    }

    const logout = await request(server, {
      path: "/auth2/logout",
      client: "ios",
      cookie,
    });
    assert.equal(logout.statusCode, 200);
    assert.equal(logout.body.success, true);
    assert.equal(revokeCount, 1);
    assert.equal(revokedTokens[0], "rotated-fixture-user");
    assert.match(logout.headers["set-cookie"]?.[0] ?? "", /^lis\.sid=;/);

    const afterLogout = await request(server, {
      method: "GET",
      path: "/auth2/me",
      client: "ios",
      cookie,
    });
    assert.equal(afterLogout.statusCode, 401);


    for (const client of ["web", "desktop"]) {
      const login = await request(server, {
        path: "/auth2/login", client: "desktop",
        body: { username: "race-" + client, password: "correct" },
      });
      assert.equal(login.statusCode, 200);
      const oldCookie = sessionCookie(login);
      const gate = { started: deferred(), finish: deferred() };
      pauseRefresh = gate;
      const refresh = request(server, { method: "GET", path: "/auth2/me", client: "desktop", cookie: oldCookie });
      await gate.started.promise;

      const lateSave = client === "web" ? request(server, { path: "/late-session-save/logout", cookie: oldCookie }) : undefined;
      if (lateSave) await staleSave.logout.started.promise;
      try {
        const loggedOut = await request(peer, {
          path: client === "web" ? "/auth/logout" : "/auth2/logout", client: "desktop", cookie: oldCookie,
        });
        assert.equal(loggedOut.statusCode, 200);
        assert.deepEqual(loggedOut.body, client === "web" ? { redirect: process.env.PUBLIC_FRONTEND_URL } : { success: true });
        assert.match(loggedOut.headers["set-cookie"]?.[0] ?? "", /^lis\.sid=;/);
      } finally {
        gate.finish.resolve();
        staleSave.logout.finish.resolve();
        pauseRefresh = undefined;
      }

      const blockedRefresh = await refresh;
      assert.equal(blockedRefresh.statusCode, 401);
      assert.equal(blockedRefresh.headers["set-cookie"], undefined);
      if (lateSave) assert.equal((await lateSave).statusCode, 200);
      const oldWebSession = await request(peer, { method: "GET", path: "/auth/me", cookie: oldCookie });
      assert.equal(oldWebSession.statusCode, 401);
      assert.equal(oldWebSession.body.user, null);
    }

    for (const mode of ["web", "desktop"]) {
      const start = await request(server, {
        method: "GET", path: "/auth/login?mode=" + mode + "&return_to=%2Fdashboard%3Ftab%3D1",
        origin: process.env.INTRANET_FRONTEND_URL,
      });
      assert.equal(start.statusCode, 302);
      const browserCookie = sessionCookie(start);
      const state = new URL(start.headers.location ?? "").searchParams.get("state");
      assert(state);
      const callback = await request(peer, {
        method: "GET", path: "/auth/callback?code=fixture-code&state=" + encodeURIComponent(state),
        cookie: browserCookie,
      });
      assert.equal(callback.statusCode, 302);
      assert.equal(callback.headers.location, mode === "web" ? process.env.INTRANET_FRONTEND_URL : "/auth/desktop-ok");
      const profile = await request(server, { method: "GET", path: "/auth/me", cookie: browserCookie });
      assert.equal(profile.statusCode, 200);
      assert.equal((profile.body.user as { sub: string }).sub, "keycloak-browser-user");
      assert.equal(profile.body.pendingClientPath, mode === "web" ? "/dashboard?tab=1" : undefined);
      const nextProfile = await request(peer, { method: "GET", path: "/auth/me", cookie: browserCookie });
      assert.equal(nextProfile.statusCode, 200);
      assert.equal(nextProfile.body.pendingClientPath, undefined);
    }

    const adminIdentity = await resolveIdentity({
      tokenSet: {
        access_token: jwt(["admin"], fresh),
        claims: () => ({ realm_access: { roles: ["admin"] } }),
      },
      userInfo: { sub: "keycloak-admin-user", preferred_username: "renamed-admin" },
    });
    assert.deepEqual(adminIdentity, { subject: "keycloak-admin-user", regio_id: "admin", is_admin: true });
    assert.equal(await resolveIdentity({ tokenSet: {}, userInfo: { preferred_username: "admin-user" } }), null);
  } finally {
    await Promise.all([close(server), close(peer)]);
    if (redis) {
      for await (const keys of redis.scanIterator({ MATCH: prefix + "*" })) {
        if (keys.length) await redis.del(keys);
      }
      await redis.quit();
    }
  }
}

run()
  .then(() => console.log("auth2 iOS contract tests passed"))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
