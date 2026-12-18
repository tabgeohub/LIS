# P3 · Accessibility and release checks

[Plan](00-start-here.md) · [Session](01-session-and-basemap.md) · [Sizing](02-map-and-table.md) · [Workspace](03-workspace.md) · [Workflows](04-workflows.md)

Copy the results table for each candidate build. Run an initial baseline before P0, repeat the relevant checks after each package and run the complete set before merge. Entries below are planned checks. Prior review measurements are in [00](00-start-here.md).

## 1. Prepare comparable runs

- [ ] Record branch, commit, browser version, CSS viewport, zoom, role category, basemap, environment and whether the session is fresh or restored. Use the same non-sensitive test data for both branches. Keep credentials and real account details out of evidence.
- [ ] Use the normal local app origin and backend. From the repository root, `npm start` runs both when they are not already running. Check local configuration before opening the app. Use a test account with a region, an admin account and a restricted account where available.
- [ ] Capture the signed-out card, authenticated map with data, four ribbons, open side panels, compact and expanded table, editing wizard, login error and dashboard. Use a consistent map extent. Save only sanitized evidence.
- [ ] Repeat layout checks at 1280 × 720, 1366 × 768, 1440 × 900 and 1920 × 1080 CSS pixels. Check a narrow window around 1024 px and desktop zoom at 125%, 150% and 200%. Record the actual CSS width after zoom. Prioritize Chrome and Edge.

## 2. Automated checks

Run the existing scripts from the repository root. Run backend checks after integrating session changes or modifying backend behavior.

```powershell
npm test -- --run
npm run build
npm --prefix backend run test:auth2-ios-contract
npm --prefix backend run test:arcgis-ios-contract
npm --prefix backend run test:basemaps
npm --prefix backend run test:layers
npm --prefix backend run build
```

The frontend Vitest configuration uses a Node environment. Keep status classification, retry decisions, sizing and command allocation in pure functions covered by unit tests. Exercise ArcGIS rendering, keyboard focus and actual element sizes in a browser. The backend contract tests do not establish that the signed-in viewer recovers.

- [ ] Add regression tests for [01](01-session-and-basemap.md) and every size example in [02](02-map-and-table.md).
- [ ] Test command grouping at exact fit, one pixel below fit, narrower than the combined primary tools and after growing again. Assert every allowed command appears exactly once, including disabled actions when appropriate.
- [ ] Retain coverage for tab navigation, ribbon state, icon paths, map symbols and Timeslider dates. Document any baseline failure separately from new regressions.

## 3. Browser scenarios

| ID | Exercise | Expected result |
| --- | --- | --- |
| M1 | Start signed out, sign in, reload and open a deep link. | One appropriate sign-in prompt. The correct region and primary layer load after authentication. |
| M2 | Let an active test session refresh, then pan and zoom. Test confirmed expiry separately. | Normal renewal retains the extent and tools. Expiry shows one login action. No repeated request loop. |
| M3 | Simulate a temporary auth outage and a denied role separately. | Temporary outage permits recovery. Denied access gives guidance without repeated login attempts. |
| M4 | In an isolated test, fail only the vector metadata request while leaving hillshade available. Restore it and retry. | Layer failure appears even when the view is ready. Recovery restores visible labels and map detail. |
| M5 | Switch rapidly between all three backgrounds, then toggle Ondergrond off and on. Fail one optional overlay. | Latest selection wins. Intentional hiding is respected. Optional failure leaves other layers usable. |
| M6 | Close, open, expand, drag and close the table ten times. Combine with both drawers, ribbon collapse, fullscreen and window resize. | Positive visible map dimensions, working pan and selection, no lingering suspension, clipped rows or overlapping controls. |
| M7 | Navigate away and back, then sign out and use a second test account. | One active map view and refresh schedule. No stale private graphics, previous role or duplicated event handling. |
| U1 | Exercise every ribbon with a mouse and keyboard, including Meer, search and user controls. | No missing commands. Selection, disabled states, focus return and action counts are correct. |
| U2 | Perform the flight-plan pilot and the walkthroughs in [04](04-workflows.md). Include failed validation, canceled deletion and a failed save. | Drafts, selection, action availability and data match the intended flow. Retry cannot create a duplicate. |
| U3 | Review dashboard lists with long values, zero results, permission denial and failed requests. | Distinct Dutch messages, visible actions and preserved context after closing a dialog. |
| U4 | Check point and polygon visibility on each basemap, including drawing, hover and selection. | Symbols remain distinguishable and hit targets work. Controls do not intercept clicks outside their bounds. |

Use test fixtures or a browser-local failure simulation for outage cases. Avoid changes to shared services or production records. Where an account, service or test condition is unavailable, record the specific gap as **Blocked**.

## 4. Accessibility and final polish

- [ ] Tab through the shell, tool groups, drawers, divider, dialogs and table actions. Confirm visible focus, logical order, no focus behind a modal and focus return on close. Test arrow navigation, Home, End, Enter, Space and Escape where applicable.
- [ ] Check accessible names and state with a screen reader or browser accessibility tree. Verify icon-only controls, selected tabs, slider dates, required fields, error messages and loading announcements. Routine map tile updates should stay quiet.
- [ ] Check text and control contrast against actual backgrounds, particularly muted captions, red actions, active tabs and controls over aerial imagery. Use project targets of 4.5:1 for normal text and 3:1 for large text and essential control boundaries.
- [ ] Enable reduced motion. Verify drawer, ribbon and login transitions, loading indicators and focus timing. At 200% zoom confirm the last action in every modal or drawer is reachable.
- [ ] Review the browser console and network activity after repeated navigation. Investigate unhandled rejections, recurring 401s after sign-in, unexpected requests after logout, duplicate handlers and repeated resize errors.

## 5. Record the outcome

Use **Pass**, **Fail**, **Blocked** or **Pending**. Split grouped rows into individual cases if the results differ.

| Case | Build and environment | Result | Evidence or remaining issue |
| --- | --- | --- | --- |
| Automated checks | | Pending | |
| M1–M3 · Session | | Pending | |
| M4–M5 · Layers | | Pending | |
| M6 · Layout | | Pending | |
| M7 · Lifecycle | | Pending | |
| U1 · Navigation | | Pending | |
| U2 · Field workflows | | Pending | |
| U3 · Administration | | Pending | |
| U4 · Map symbols | | Pending | |
| Accessibility and zoom | | Pending | |

For each failure record the exact steps, expected and actual result, first failing request or UI action, repeatability and affected branch. For map incidents include container dimensions, suspension, selected layer and error category.

**Merge decision** — Confirm authenticated map startup and recovery, visible map during table resizing, command reachability and safe editing before sign-off. A blocked authenticated run leaves the original incident open. List unresolved issues and their impact in the review.
