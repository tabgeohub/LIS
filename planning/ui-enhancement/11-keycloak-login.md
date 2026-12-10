# 11 — Keycloak login theme (align to iOS LoginView)

**Status:** pending  
**Depends on:** brand assets + Keycloak realm access + iOS `LoginView` / `LISLogo` as visual reference  
**Priority:** optional parallel track — does **not** block React UI steps  
**Look & feel source:** iOS `Features/Authentication/LoginView.swift` + `LISLogo` + theme primary `#1F73D9`

## Goal

Make the Sign-in page feel like **LIS Mobile login** (light, logo, clear primary CTA, readable fields) instead of the default dark Keycloak low-poly template — while keeping OIDC behavior unchanged.

## Important constraint

The login page is served by Keycloak (`otggate.rws.nl/...`), **not** by the React app. There is **no Keycloak theme package in this repo** today.

Work may require:

- Access to Keycloak realm admin / theme deployment
- A separate theme repo or folder approved by infra
- LIS logo asset (from iOS `Assets.xcassets/LISLogo`)

## Current UX issues to fix

- Generic “TST-LIS-LOCALHOST” presentation
- Dated dark low-poly background (unlike iOS light login)
- Low-contrast dark inputs
- Little/no product branding / no logo
- English copy while app UI is Dutch (prefer Dutch like iOS if approved)

## Scope

### In scope (theme)

- Custom Keycloak login theme (FTL + CSS + assets)
- Light surfaces closer to iOS `systemGroupedBackground` / white card
- LIS logo
- Primary button `#1F73D9`
- Better contrast and focus states
- Dutch copy if approved (e.g. tone of “Meld aan om vluchtplannen veilig te gebruiken.”)

### Out of scope

- Replacing Keycloak with a custom React login form as the IdP UI
- Changing OIDC client config except as required to load the theme
- Building forgot-password flows unless already supported by the realm

## Implementation checklist

- [ ] Confirm who owns Keycloak theme deployment for tst/prod
- [ ] Export/use `LISLogo` (and any approved brand rules)
- [ ] Create/adapt Keycloak theme matching iOS LoginView feel + web tokens
- [ ] Test on tst realm first
- [ ] Document prod deploy steps
- [ ] Verify login still returns to LIS with session cookie

## Acceptance criteria

- [ ] Login page feels like the same product as iOS login + refreshed web app
- [ ] Light, branded, readable; primary `#1F73D9`
- [ ] Auth still works end-to-end
- [ ] React app changes not required for success of this step

## Do not

- Block Home UI shipping on Keycloak approval
- Put secrets or realm admin passwords into this repo
- Keep the dark low-poly default if a custom theme is possible
