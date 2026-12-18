# P0 · Session and basemap recovery

[Plan](00-start-here.md) · [Sizing failure](02-map-and-table.md) · [Verification](05-verification.md)

**Goal** — Explain a failed map, keep working layers usable and recover without forcing a page reload when the session remains valid.

## Implementation progress

- Implemented on `new-style-tst` without merging `tst-main`. Session bootstrap precedes ArcGIS token acquisition and map creation. Token refresh is coordinated, cancelled on logout or unmount and distinguishes access, expiry and temporary failure.
- The viewer monitors its view, base layers and operational layer load state. It shows a Dutch status message and offers retry for map and temporary session failures. Basemap retry replaces the chosen background while retaining the map view and operational layers.
- Automated coverage includes token response classification, cancellation, bounded retry, refresh coordination and map health classification. The full frontend test suite passed locally. A browser run with a simulated account confirmed the signed-out startup and a visible basemap failure message.
- Still to verify with a real authenticated LIS session and real ArcGIS services — cold start, token renewal, expiry, logout followed by another login, a successful retry after an actual vector-layer failure, stale basemap-switch failures and the correct regional data. The intermittent signed-in failure remains unconfirmed. Record these results in [05](05-verification.md).
- Operational layer failures are reported with affected names and offer an in-place retry for layers owned by the legend and selected-flight path. A fresh instance is loaded before it replaces the failed layer. Legend toggles and flight-path cleanup follow the replacement. Layers with other owners are left in place and still require their owners to be integrated before they can be retried safely.
- A local ArcGIS SDK browser test simulated a failed GeoJSON layer and a successful retry, with the same layer ID and opacity. It also checked that MapImage and WMS URLs and configured sublayers survive reconstruction, and that a selected-flight path can be rebuilt with its source points. Unit tests cover repeated failures, removal, hiding and session changes during retry. The real authenticated services and layer-view errors remain to be verified.
- The separate table sizing problem remains in [02](02-map-and-table.md). Backend session coordination from `tst-main` has not been integrated. Retest the frontend session handling after that eventual integration.

## 1. Reproduce before choosing the fix

Run LIS on its configured origin, normally `http://localhost:3000` with the backend on port 5000. An alternate preview port produced a separate CORS failure during review. Keep the proxy and its session checks enabled.

- [ ] Use a fresh signed-out window, then sign in through the normal login flow. Repeat with an existing session on a hard reload. Leave an authenticated test session idle through a refresh and pan into an uncached area.
- [ ] Record the order, elapsed times and statuses for `/auth/me`, `/api/arcgis/token`, `/api/arcgis/proxy`, World Basemap metadata, style, sprites, fonts and tiles. Check for a service error in a successful HTTP response. Omit query strings, tokens, cookies, account data and private features from evidence.
- [ ] At failure, record map container and canvas dimensions, active basemap, Ondergrond toggle, visible base layers, layer errors, view readiness, suspended state and fatal rendering error. Compare before and after closing the table, changing basemap and retrying.
- [ ] Classify the failure using the table below. Add a regression test for each confirmed cause. Keep an intermittent signed-in failure marked unverified if only the signed-out case reproduces.

| Signal | Next action |
| --- | --- |
| Zero height or width in a visible workspace | Inspect the panel bounds in [02](02-map-and-table.md). Skip network recovery. |
| Signed out or confirmed expired LIS session | Show the matching login prompt once. Stop protected map requests. |
| Active session with one failed proxy request | Recheck the session and ArcGIS credential result once. Inspect the affected service and permissions. |
| 403 or missing application role | Explain access restrictions. Avoid a login loop. |
| Temporary session service failure, network loss or timeout | Preserve the workflow and offer retry. Respect any server retry delay. |
| View ready, World Topo failed, hillshade loaded | Inspect the failed vector layer and its dependent resources. Hillshade alone does not establish success. |
| Ondergrond turned off by the user | Respect the setting. Leave the basemap selector accessible. |
| Healthy requests, nonzero size, fatal view error | Investigate rendering recovery separately. Test context loss on a development instance. |

## 2. Coordinate startup and refresh

Start in [App.tsx](../../src/App.tsx), [bootstrapAuthMe.ts](../../src/bootstrapAuthMe.ts), [ArcGISAuthProvider](../../src/Components/Common/ArcGISAuthProvider.tsx) and [the token helpers](../../src/helpers/tokens/).

Today the session check and ArcGIS bootstrap can finish in either order. The token helper returns false for 401 and 403, its caller ignores that result, and the provider also marks itself ready after exceptions. The provider wraps every route. Blocking it indefinitely would hide login and unrelated pages.

- [ ] Model session checking, signed out, missing role, authenticated and temporarily unavailable as distinct states. Check HTTP status before applying user data. Preserve the pending client path and existing role resolution.
- [ ] After integrating the backend changes, handle `503 AUTH_TEMPORARILY_UNAVAILABLE` and `Retry-After` separately from 401. Check the actual response contract on each endpoint.
- [ ] Keep the shell and authentication UI renderable. Start protected map work only when the required session, role and ArcGIS credentials are ready. Expose a typed token result that distinguishes access denial, expiry and transient failure.
- [ ] Use one in-flight refresh per session. Review both [proxy registration paths](../../src/helpers/auth/arcgisTokenRegistration.ts) and [token setup](../../src/helpers/tokens/configureArcGisProxy.ts). Make setup idempotent. Stop timers on logout and unmount, including when an async setup completes after cleanup. Ignore late responses from an earlier session.
- [ ] Use a bounded retry for safe reads. Revalidate once on an unexpected 401 and stop if it repeats. Never automatically replay a save, delete, upload or other write as part of map recovery.

## 3. Monitor the layer the user actually chose

Inspect [MapComp](../../src/Components/HomePage/Body/MapViewComp/MapComp.tsx), [useMapInitialization](../../src/Components/HomePage/hooks/map/useMapInitialization.ts), [createMapView](../../src/helpers/ArcGISHelpers/createMapView.ts), [the basemap selector](../../src/Components/HomePage/Body/Left/Common/KaartLegend/useBasemapsListModel.ts) and [the map store](../../src/hooks/zustand/ui/mapViewState.ts).

- [ ] Separate view readiness from layer health. Observe initial view rejection, base layer load and layer-view creation errors, and fatal rendering errors. Handle rejection from the zoom-label setup. Avoid reporting ordinary tile loading during a pan as a failed map.
- [ ] Track the current selection and request generation. Unsubscribe old watchers when switching maps. A late Topo failure must never replace a successful Luchtfoto selection. Treat an optional overlay failure as a partial failure.
- [ ] Retry the failed layer or recreate the selected basemap with a fresh layer instance if necessary. Preserve the current extent, scale, enabled overlays, visibility choice and unsaved geometry within the same session. Keep a working background visible during a switch where possible.
- [ ] Reserve view recreation for an unrecoverable view error. Dispose owned watchers, timers, handlers and view resources on unmount. Clear only the store references belonging to that view. Verify React Strict Mode setup, cleanup and setup again.
- [ ] Review `map.removeAll()` on logout and the one-time initialization guard together. Clear protected data on logout. Ensure the next session receives fresh operational layers, correct region and a single live view. Avoid re-running the initial region zoom after a routine token refresh.

## 4. Show an actionable state

Use the existing [login banner](../../src/Components/HomePage/Body/Common/useNotLoggedInBanner.ts) for identity issues and [map overlays](../../src/Components/HomePage/Body/MapViewComp/MapViewOverlays.tsx) for failures confined to the map. Show one persistent message with an accessible status announcement. Clear it after recovery.

| Condition | Proposed Dutch message | Action |
| --- | --- | --- |
| Initial load | Kaart wordt geladen… | Show a retry option if loading times out |
| First visit | U bent niet ingelogd. | Inloggen |
| Confirmed expiry | Uw sessie is verlopen. Log opnieuw in. | Inloggen |
| Authentication unavailable | Inloggen is tijdelijk niet mogelijk. | Opnieuw proberen |
| Basemap failed | De achtergrondkaart kon niet worden geladen. | Opnieuw proberen / Andere achtergrondkaart |
| Overlay failed | Sommige kaartlagen zijn niet beschikbaar. | Show affected layers and retry |
| Offline | Geen verbinding met de kaartserver. | Opnieuw proberen |

## Done when

- [ ] Tests cover late refresh completion after logout, repeated 401, 403, temporary 503, failed vector layer with healthy hillshade, stale selection errors and retry success.
- [ ] Signed-in cold start, session renewal and logout followed by another login work without duplicate intervals, stale features or a blank page.
- [ ] A simulated failure recovers with one retry. Repeated failure leaves a stable explanation and usable controls. Record the authenticated result in [05](05-verification.md).
