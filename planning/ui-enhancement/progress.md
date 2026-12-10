# Progress — LIS UI enhancement

## Session log

### 2026-03-09 — Planning only

- Created `planning/ui-enhancement/` with README, overview, steps 01–12, findings, and this progress file.
- No UI code implemented yet.
- User will implement steps in later chats.

### 2026-03-09 — Baseline screenshots

- Captured before screenshots into `planning/ui-enhancement/screenshots/before/`
- Sections: not-logged-in modal, Voorbereiding, Nabewerking, Tools, Timeslider, flight-plan selected ribbon, dashboard (2 views), Keycloak login
- Also copied user-provided logged-in Voorbereiding + Keycloak images as `00-user-provided-*`
- Note: browser session was mostly logged out; ribbons for other pages were opened via Zustand for visual baselines
- After folder not created yet — add matching files when UI steps are done

## How implementing chats should log

After each work session, append:

```md
### YYYY-MM-DD — Step NN

- Status: in_progress | complete | blocked
- Files changed: …
- Verified: …
- Notes / blockers: …
```

Also update the status table in `00-overview.md`.

### 2026-03-09 — Plans updated for iOS look & feel

- User locked: iOS theme = source of truth for website look and feel
- Updated `README.md`, `00`–`12` step files, and `findings-ios-alignment.md`
- Primary web blue locked to `#1F73D9`; keep ribbon IA; adapt density for desktop
- No UI code implemented in this update

### 2026-12-09 — Step 01

- Status: complete
- Files changed:
  - `tailwind.config.js` — iOS-mapped semantic colors, radii, spacing, `duration-theme`
  - `src/index.css` — CSS vars, `.inputClass` / `.labelClass` / `.gray-button`, scrollbars, timeslider datepicker
  - `src/Components/HomePage/Head/Users/index.tsx` — login button uses `bg-primary`
  - `src/Components/HomePage/Head/HeadButtonsTimeslider.tsx` + `timeslider/TimesliderRangeTrack.tsx` — `#1F73D9`
  - `planning/ui-enhancement/token-map.md` — web ↔ iOS mapping table
- Verified: `npx tailwindcss -i ./src/index.css …` → `TAILWIND_OK`; compiled primary is `#1f73d9` / `rgb(31 115 217)`
- Notes / blockers: feature-wizard one-offs with classic blue left for later steps; no feature logic changed

### 2026-12-09 — Step 02

- Status: complete
- Files changed:
  - `src/Components/HomePage/Head/Common/Pages.tsx` — iOS-token tab bar; underline active; no scale bounce; disabled/hover/focus
  - `src/Components/HomePage/Head/Search/index.tsx` — light height/token align only (full search chrome = step 04)
- Verified: same four pages/order via unchanged `pages` + `usePageSelection`; gating still `user_id === 0 || role === undefined`
- Notes: active pattern = primary underline + surface fill (recorded in step 02 for reuse)

### 2026-12-09 — Step 03

- Status: complete
- Files changed:
  - `Head/Common/ribbonStyles.ts` (new) — shared tray/group/tool/badge classes
  - `Head/Common/RibbonToolBtn.tsx` (new) — presentational iOS selected-card tile
  - `Head/Common/RibbonGroup.tsx` (new) — labeled group shell
  - `Head/Common/CommonTabBtn.tsx` — uses RibbonToolBtn; skips side effects when disabled
  - `Head/Common/FilterTabs.tsx` — same chrome via RibbonGroup/RibbonToolBtn (no resetFeatures on filter)
  - `Head/HeaderButtons/index.tsx` — surface tray + 280ms page fade
  - `Head/HeadButtonsVoorbereiding.tsx` / `Nabewerking.tsx` / `Tools.tsx` — RibbonGroup; same tool order/handlers
  - `Head/HeadButtonsTimeslider.tsx` + timeslider date/track/loading shells — denser token chrome; thumb glow uses `#1F73D9`
- Verified: Tailwind compile includes `bg-primary/10` (`#1f73d91a`), `primary-muted`, `duration-theme`, `rounded-control`; no tool reorder; tab defs untouched
- Notes / rulings:
  - Selected = primary border + ~10% fill
  - Filter reset remains clickable when logged out (prior behavior)
  - Disabled CommonTabBtn no longer logs/resets (bug fix)

### 2026-12-09 — Step 04

- Status: complete
- Files changed:
  - `Head/Search/index.tsx` — iOS input tokens, focus ring, submit button chrome
  - `Head/Users/index.tsx` — primary Inloggen / avatar with hover+focus
  - `Head/Users/UserList.tsx` — calm menu, surface header, primary links, danger logout
  - `Head/Users/LogoutModal.tsx` — secondary cancel + danger confirm; panel radius
  - `Body/Common/notLoggedInBannerTheme.ts` + LoginBanner* — light branded login card (primary bar + logo); no-role stays danger
  - `Head/Common/Pages.tsx` — tighter search/user gap alignment
- Verified: auth redirects still `/auth/login` + `/auth/logout`; no password form; Tailwind has `bg-overlay`, `bg-danger`, `rounded-panel`
- Notes: logo from `public/logo.png`; Keycloak remains IdP

### 2026-12-09 — Step 05

- Status: complete
- Files changed:
  - `Left/Common/leftPanelStyles.ts` (new) — shell/footer/header/bottom-tab classes
  - `Left/Common/Layout` — surface panel + sunken footer rail
  - `TabHeaderChrome` + `KaartLegend/Head` — clearer title + close affordance
  - `BottomTabs/*` — primary icon + white selected chip on sunken rail
  - `ChevronButton` — clearer collapse/expand control
  - `ResizableSidebarPanel` — wider hoverable resize handle, 280ms motion
  - Right panel shell/header/list chrome token-aligned (optional consistency)
- Verified: `Left/index.tsx` tab→content map unchanged; no wizard step form edits
- Notes: chrome only; forms/buttons deepen in steps 06–07

### 2026-12-09 — Step 06

- Status: complete
- Files changed:
  - `src/index.css` — `.inputClass` / `.labelClass` refined; added `.primary-button`, `.secondary-button`, `.danger-button`, `.checkboxClass`; `.gray-button` = secondary alias
  - `FormComponents/*` — tokenized labels/fields/checkbox/select placeholder
  - `Wizard/WizardButtonBar` + `resolveWizardButtonClass` — primary/secondary/danger from label or `variant`
  - Shared filter/edit/plan panels + a few Common accents (`blue-500` → `primary`)
- Verified: Tailwind compile includes new button classes + `opacity:.45`; Formik wiring untouched
- Notes: desktop control height ~32–35px; wizard screens inherit via shared classes

### 2026-12-09 — Step 07

- Status: complete
- Files changed:
  - `Common/modalStyles.ts` (new) + `Modal.tsx` — overlay `#000@35%`, panel radius/border/shadow
  - `ConfirmModalChrome` — surface header, centered title, token close
  - `CancelModal` — uses shared Modal + primary/danger buttons
  - `WizardLoadingOverlay` + `wizardButtonBarClass` + `ScrollButtonsLayout` — calm token chrome
  - PopupModal container/header; LogoutModal; confirm dialogs (Prepare/Remove/Delete/Status/Exporter/Uploaden/EditGeometry/Dashboard delete)
- Verified: Headless UI open/close API unchanged; no wizard step logic edits
- Notes: destructive confirms → danger; prepare/status → primary; cancel → secondary

### 2026-12-09 — Step 08

- Status: complete
- Files changed:
  - `MapViewComp/mapChromeStyles.ts` (new) — floating chip/panel/header classes
  - BasemapWidget + panel + BasemapOptionsList — iOS chip selection language
  - HoveredPointPopup / MapPathPointPopup / FeatureLayerPopup / MapTopMessageBanner — token popups
  - MapViewMapSection + MapViewBottomSection + bottom TabButtons — surface/resize chrome
  - `index.css` Esri search visible chrome → CSS vars only (hides unchanged)
- Verified: no deep Esri zoom/widget theme; map workflows untouched
- Notes: collapse chevron already done in step 05

### 2026-12-09 — Step 09

- Status: complete
- Files changed:
  - `helpers/motion/lisMotion.ts` (new) — shared 280ms fade/slide presets
  - `tailwind.config.js` — `ease-theme`; `App.tsx` — token Toaster
  - Shell + map popups/panels + UserList + LoginBanner → `lisMotion`
  - DrawingTool Confirm/Clear/Options/Actions — removed scale bounce; focus rings
  - LoginRequiredModal — spring → calm fade; LoadingBars quieter pulse
  - Ribbon disabled opacity `0.45`; empty-state text → `text-muted`
- Verified: no Formik/wizard logic edits; map markers not animated
- Notes: focus-visible already on shell from earlier steps; this step standardizes timing

### 2026-12-09 — Step 10

- Status: complete
- Files changed:
  - `DashboardPage/dashboardStyles.ts` (new) — panel/nav/table/action chrome
  - Shell: `index.tsx`, `Navbar.tsx`, `Sidebar.tsx` — surface + selected-row nav + danger logout
  - Lists: AllUsersTable + Table + AllRoles — token panels/tables/action links
  - Forms: AddUser, EditUser*, ResetPassword, PasswordConfirmFields, RoleSelect, NoUserSelectedPanel
  - FlightMigration + MigratedFlightDetail — presentation only (shared buttons/inputs)
- Verified: no Keycloak/migration logic edits; role gating/tab keys unchanged; no leftover `blue-700`/`gray-*` chrome in DashboardPage
- Notes: DeleteConfirmModal already done in step 07

### 2026-03-09 — New-UI-Fixings plans

- After before/after review: too much gray, cramped spacing, weak iOS signal
- Created `planning/ui-enhancement/New-UI-Fixings/` (README + fixes 00–05)
- No fix code in this session — implement in other chats

### 2026-12-09 — New-UI-Fixings 01

- Status: complete
- Files changed:
  - `Head/Common/ribbonStyles.ts` — ribbon tray `bg-white` (was surface)
  - `Left/Common/leftPanelStyles.ts` — panel bodies white; header rail `bg-surface`; footer stays sunken
  - `Head/Common/Pages.tsx` — active tab lifts to white on sunken track
  - `TabHeaderChrome` + `KaartLegend/Head` — header rail chrome (border replaces extra divider)
  - `LoginBannerCardBody` — white content body
  - `Right/SelectedPlansPointsList` — white shell (header rail still sunken)
- Verified: `npx tailwindcss -i ./src/index.css …` → `TAILWIND_OK`; content shells use `bg-white`, rails keep `surface` / `surface-sunken`
- Notes: surface tokens kept for rails; dashboard white-on-sunken unchanged; no IA changes

## Current state

- **Planning:** complete (iOS-aligned)
- **Implementation:** steps 01–10 complete
- **New-UI-Fixings:** 01–05 complete
- **Next action:** optional Keycloak ([11-keycloak-login.md](./11-keycloak-login.md)) or human reviewer sign-off on 05

### 2026-12-09 — New-UI-Fixings 05

- Status: complete
- Verified:
  - Visual: white content vs gray rails; strong selected ribbon; iOS button family; map space OK
  - Familiarity: same page/tool order/labels; Search/Users top-right
  - Smoke: all 4 pages switch; Vluchten Zoeken + Vluchtplan aanmaken open; Annuleren works; logout modal open/cancel
  - Auth endpoints still `/auth/login` + `/auth/logout`
  - Tailwind tokens OK; classic blue only as CSS var opt-in
- After shots: `screenshots/after/05-nabewerking-vluchten-zoeken.png`, `05-voorbereiding-ribbon.png`, `05-logout-modal.png`
- Notes: soft-auth used for UI smoke (no Keycloak round-trip in this session)

### 2026-12-09 — New-UI-Fixings 04

- Status: complete
- Files changed (hotspot polish):
  - Ribbon: `ribbonStyles` min-height + label separator; Nabewerking/Filter `items-stretch`
  - Panel chrome: larger close hit target; bottom tabs `px-lis-outer`
  - `.quiet-button` + `resolveWizardButtonClass` annuleren → quiet
  - Vluchten zoeken Step1 list/filter/footer hierarchy; Step2 action variants (Waarnemingen primary, Annuleren quiet)
  - `FlightPlanClickableRow` / summary / count badge → primary selected language
  - Popup header rail + button hierarchy; basemap chip / chevron light touch
  - Screenshot check: `screenshots/after/04-ribbon-groups.png` (logged-out Voorbereiding ribbon)
- Verified: Tailwind includes `quiet-button` + `primary-muted`; no IA/label changes
- Ruling: Step2 primary CTA = Waarnemingen (main post-select workflow) — cost if wrong: swap variant to another middle action

### 2026-12-09 — New-UI-Fixings 03

- Status: complete
- Files changed:
  - `ribbonStyles.ts` — selected = primary border + `primary-muted` + semibold
  - `Pages.tsx` — thicker primary underline + `primary-muted` active chip
  - `leftPanelStyles` bottom tabs — primary top border + muted fill when active
  - `index.css` secondary — white + primary outline (clearer iOS secondary)
  - `PanelActionButtons.tsx` (new) — replaces blue text-link action clusters
  - Popup / Result / Searched / Tools / EditGeometry / SelectedPoint action rows → button rows
  - Buffer actions + export download → primary/secondary/danger classes
  - `resolveWizardButtonClass` — broader primary label match; Pick-style input
- Verified: Tailwind → `TAILWIND_OK` (`bg-primary-muted`, `border-primary`, `primary-button`)
- Notes: `#0070BC` only remains as classic CSS var opt-in; no IA/label changes

### 2026-12-09 — New-UI-Fixings 02

- Status: complete
- Files changed:
  - `ribbonStyles.ts` — tray/group/tool padding + tool gaps via ribbon tokens
  - `HeadButtonsVoorbereiding/Nabewerking/Tools` — group gap `gap-x-ribbon`
  - `leftPanelStyles.ts` — header `py-lis-row`, bottom tabs `px-lis-section`, `panelBodyClass`
  - `wizardButtonBarClass.ts` — edge padding + `PANEL_ACTION_ROW_CLASS`
  - VluchtenZoeken Step2 + EditFlight / NoneAction / Foto footers — lis spacing
  - `PlanInformationPanel`, `ScrollButtonsLayout`, `ConfirmModalChrome` — action/footer air
  - `index.css` buttons — `px-lis-section`
- Verified: Tailwind compile → `TAILWIND_OK` (lis-/ribbon- spacing utilities present)
- Notes: kept desktop density; no 52px controls; header growth limited to ribbon-sm
