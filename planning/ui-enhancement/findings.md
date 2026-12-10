# Findings — LIS UI enhancement

## Product intent (from planning chat)

- User wants a **big visible UI change** on entering the app.
- UI is ~10 years old and feels dated.
- Must remain **easy to use** for existing operators — familiarity over novelty.
- Agreed approach: **modernize in place** (same IA, fresher surfaces).
- **Locked:** LIS-iOS theme is source of truth for look & feel; web primary = `#1F73D9`; keep ribbon IA. See `findings-ios-alignment.md`.

## Screens reviewed

1. **Home / Voorbereiding** — page tabs + tall ribbon + ArcGIS map with blue points/polygons over NL.
2. **Keycloak Sign in** — external OIDC page (`otggate.rws.nl`), dark low-poly background, generic template, low-contrast inputs.

## Architecture facts

| Topic | Finding |
|-------|---------|
| Stack | React 18 + TS + Vite + Tailwind + Zustand + React Query + ArcGIS |
| Main UI | Mostly one Home shell; few routes |
| Ribbon | Not routing — Zustand `selectedPage` / `selectedTab` |
| Auth | Backend OIDC redirect to Keycloak; no in-repo login page |
| Tokens | Minimal — `primary: #0070BC` in `tailwind.config.js` |
| Global CSS | `src/index.css` — `.inputClass`, `.labelClass`, `.gray-button`, Esri overrides |
| UI libs | Headless UI (modals), Framer Motion, react-icons, react-hot-toast |
| Design docs | No DESIGN.md / style guide in repo |
| Unused | `sass` in package.json appears unused |

## High-leverage files

1. `tailwind.config.js`
2. `src/index.css`
3. `src/Components/HomePage/index.tsx`
4. `src/Components/HomePage/Head/Common/Pages.tsx`
5. `src/Components/HomePage/Head/Common/CommonTabBtn.tsx`
6. `src/Components/HomePage/Head/HeaderButtons/index.tsx`
7. `src/Components/HomePage/Head/HeadButtonsVoorbereiding.tsx` (+ other HeadButtons*)
8. `src/Components/HomePage/Head/Search/index.tsx`
9. `src/Components/HomePage/Head/Users/index.tsx`
10. `src/Components/HomePage/Body/Left/Common/Layout/index.tsx`
11. `src/Components/Common/FormComponents/*`
12. `src/Components/Common/Modal.tsx` + Wizard/*
13. `src/Components/DashboardPage/Navbar.tsx` + `Sidebar.tsx`
14. `src/constants/content.json` (labels — avoid changing unless needed)

## UX problems observed

- Ribbon consumes large vertical space; labels small/cluttered
- Flat gray/white chrome with weak hierarchy
- Active states exist but feel dated
- Login branding disconnected from app
- Almost no design-system layer → inconsistency risk during restyle

## Risks

| Risk | Mitigation |
|------|------------|
| Breaking operator muscle memory | Never reorder/rename tools; visual-only changes per step |
| Esri CSS fragility | Only style app wrappers; minimal deep widget overrides |
| Keycloak blocked by infra | Keep step 11 optional/parallel |
| Scope creep into every wizard | Prefer shared primitives; per-screen polish only if needed later |

## Open questions for implementers / product

- Official RWS/LIS logo and font rules?
- Must login be Dutch?
- Any accessibility standard mandated (WCAG level)?
- Target screen sizes for operators (typical laptop resolution)?
