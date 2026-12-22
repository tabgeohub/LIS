# 9 - Dashboard flight detail

Status: Does not apply  
Rules: [UI-rules.md](../UI-rules.md) section 5 (`/dashboard/flight/:id`) and 6

## Goal

Make the migrated flight detail page use the existing dashboard family, keep dashboard navigation, and show the original flight metadata and data sections in readable form.

## Current gaps

- The page is a standalone `<main>` with a Dashboard text link. It has no `Navbar`, `Sidebar`, or `dashboardPageClass` shell.
- It shows only Flight number, Date, Region, and Status. The finished-plan payload also includes description, theme, additional data, pilot, observer, aircraft, points, and geometries.
- The panel has no gray header and inherits `shadow-sm`.
- Date has no `tabular-nums`.
- Unauthorized copy is English, which matches this admin route. The dashboard list unauthorized copy is currently Dutch; keep this page English.

## Source files

- [src/Components/DashboardPage/MigratedFlightDetail.tsx](../../src/Components/DashboardPage/MigratedFlightDetail.tsx)
- [src/Components/DashboardPage/index.tsx](../../src/Components/DashboardPage/index.tsx)
- [src/Components/DashboardPage/Navbar.tsx](../../src/Components/DashboardPage/Navbar.tsx)
- [src/Components/DashboardPage/Sidebar.tsx](../../src/Components/DashboardPage/Sidebar.tsx)
- [src/Components/DashboardPage/dashboardStyles.ts](../../src/Components/DashboardPage/dashboardStyles.ts)
- [src/Types/finished_plans.ts](../../src/Types/finished_plans.ts)

## Required changes

- [ ] Wrap the page in the dashboard shell: `dashboardPageClass`, navbar, and sidebar or the same admin navigation used on `/dashboard`.
- [ ] Use a white `rounded-panel` with a gray `dashboardPanelHeaderClass` and 24 px body padding. Use a light border.
- [ ] Keep Flight number, Date, Region, and Status, and add the remaining readable metadata groups already stored on the finished plan: description, flight data, additional data, and point/geometry counts or lists.
- [ ] Keep 16 px body text. Use `tabular-nums` for dates, counts, and coordinates.
- [ ] Preserve the return path to `/dashboard`. Keep English labels.
- [ ] Keep loading, missing-flight, and unauthorized states distinct.

## Out of scope

- Editing a finished flight
- Changing the migration download flow on `/dashboard`

## Verification

- Open a finished flight from `/dashboard` through the normal **Finished flight plans** entry. Check loading, error, unauthorized, and a populated flight.
- Confirm dashboard navigation remains available.
- Follow [UI-rules.md](../UI-rules.md) section 6.
