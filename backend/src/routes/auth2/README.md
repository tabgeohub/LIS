# Auth2 (LIS Desktop / future iOS)

Desktop-oriented authentication under `/auth2/*`. Uses Keycloak password grant + Express session cookie (`lis.sid`).

## Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/auth2/verify-credentials` | Step 1: username/password; may return `otp_required` |
| POST | `/auth2/login` | Step 2 (or single-step): password ± OTP |
| GET | `/auth2/me` | Session status; refreshes tokens when needed |
| POST | `/auth2/logout` | Ends session; revokes refresh token |

## Client header

Set `AUTH2_REQUIRE_CLIENT_HEADER=true` to require `X-LIS-Client: desktop` or
`X-LIS-Client: ios` on all auth2 routes above. Requests with another value (or
without the header) receive `403 CLIENT_HEADER_REQUIRED`. With the setting
disabled, the existing web-compatible header-optional behavior is unchanged.

Desktop sends this header on verify, login, logout, and `/auth2/me`.

## Session duration (two layers)

Effective session length is controlled by **both**:

1. **Keycloak** — access token TTL, refresh token lifetime, SSO session max
2. **Backend** — Express session cookie `maxAge` and Redis TTL (when `SESSION_STORE=redis`)

Environment:

| Variable | Default | Meaning |
|----------|---------|---------|
| `SESSION_COOKIE_MAX_AGE_MS` | `28800000` (8 hours) | `lis.sid` cookie max age and Redis session TTL |
| `SESSION_ROLLING` | `true` (unless `"false"`) | Extends cookie on session-touching requests |

If the Express cookie expires before Keycloak refresh tokens, the client must log in again even if Keycloak would still accept a refresh.

/auth2/me can refresh Keycloak tokens while the backend session cookie is still valid. A temporary identity-provider or session-store failure returns HTTP 503 with code `AUTH_TEMPORARILY_UNAVAILABLE` and may include `Retry-After`. The response omits `authenticated`. For an expired or revoked login, the existing HTTP 401 and `authenticated: false` response still apply.

Concurrent renewals share one refresh per session. Redis-backed deployments coordinate across workers through the same Redis database. Refresh updates require the current lease and authentication version. Both logout routes remove the session before revoking its latest refresh token and expire the cookie. The website keeps its redirect response and Auth2 keeps its success response.

Roll all workers together when deploying the guarded store. Older workers can still write session snapshots without checking the authentication version.

An explicit `SESSION_STORE=redis` requires reachable Redis at startup. Local environments that use the default memory store can keep their current configuration.

## Identity contract v2 — Keycloak-only accounts

Successful `/auth2/login` and successful non-OTP `/auth2/verify-credentials`
responses add `identity`; `/auth2/me` derives the same field from the authenticated
session userinfo and token roles (also for older/website sessions):

```json
{
  "subject": "verified-keycloak-user-subject",
  "regio_id": "RWS EXAMPLE",
  "is_admin": false
}
```

`subject` is taken from the OIDC client's authenticated Keycloak userinfo `sub`,
never from an incoming request, username or display name. Accounts and permissions
are managed in Keycloak; no `lis.users` lookup or numeric `user_id` is required.
`regio_id` comes from the existing realm-role selection; `admin` yields
`is_admin: true`. If authenticated userinfo lacks a valid subject, iOS gets
`502 IDENTITY_UNAVAILABLE` before persistence. Website/Desktop login behavior,
cookie/session fixation prevention, OTP, limiters, refresh and logout are retained.
No `IDENTITY_NOT_LINKED` restriction remains.

This supersedes identity v1: native clients must consume `subject` instead of
`user_id` and update with this backend change. Numeric identifiers needed by later
upload endpoints require a separate contract; do not hash/truncate a UUID or
create database users automatically. The existing routes are unchanged.

## OTP verify step

`POST /auth2/verify-credentials`:

| User type | Step 1 behavior |
|-----------|-----------------|
| `hasOtp === true` | Username exists → `otp_required` immediately. **Password not validated.** |
| `hasOtp === false` | Password grant → `authenticated` or `password_incorrect` |
| `hasOtp === null` | Password grant; explicit Keycloak OTP signal → `otp_required`, else `password_incorrect` |

`POST /auth2/login` (Step 2) validates username + password + OTP.

| Grant result | Response |
|--------------|----------|
| Success | Login |
| Explicit OTP error | `otp_incorrect` |
| Explicit password error | `password_incorrect` |
| Ambiguous `invalid_grant` | `password_or_otp_incorrect` (cannot distinguish wrong password vs wrong OTP) |

## Manual testing

See [AUTH2_TEST_MATRIX.md](./AUTH2_TEST_MATRIX.md). The `npm run test:auth2-ios-contract` suite exercises two Express workers. Set `LIS_TEST_REDIS_URL` to a disposable Redis instance to run the same suite against the Redis store. The test uses a unique key prefix and removes its keys on completion.
