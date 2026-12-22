# 26 - Dashboard

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) section 5 (`/dashboard`) and 6

## Goal

Keep the dashboard family — `surface-sunken` page, white 12 px panels, gray headers, 24 px body padding, 16 px table body, 14 px uppercase headers — and apply that family to every dashboard panel, including Add User, Edit User, Reset Password, and Finished flight plans.

## Current gaps

- `dashboardPanelClass` includes `shadow-sm`. Flat white cards use a light border.
- Add User, Edit User, Reset Password, and the empty “no user selected” panel put the title inside the body and skip `dashboardPanelHeaderClass`.
- Finished flight plans puts the page title outside the card. The table panel has no gray header and uses `p-3` instead of the users-table padding. Headers are 16 px sentence case, not 14 px uppercase.
- Flight Migration notice uses `border-warning/30 bg-warning/10` instead of the warning card `#FFFBEB` / `#FDE68A` / `#78350F`.
- Dates use `toLocaleDateString()`, which rendered US order in the live check.
- Users table Yes/No badges use `text-xs` inside 16 px body cells.
- Users table cells are `whitespace-nowrap`. Long names should wrap, or the full value must stay available.
- Unauthorized copy on `/dashboard` is Dutch while the dashboard chrome is English.
- Delete confirm close `aria-label` is `Sluiten` on an English admin dialog. Host width is `max-w-lg` (32 rem); standard dialogs cap at 28 rem.

## Source files

- [src/Components/DashboardPage/dashboardStyles.ts](../../src/Components/DashboardPage/dashboardStyles.ts)
- [src/Components/DashboardPage/AddUser/index.tsx](../../src/Components/DashboardPage/AddUser/index.tsx)
- [src/Components/DashboardPage/EditUser/EditUserForm.tsx](../../src/Components/DashboardPage/EditUser/EditUserForm.tsx)
- [src/Components/DashboardPage/ResetPassword/ResetPasswordForm.tsx](../../src/Components/DashboardPage/ResetPassword/ResetPasswordForm.tsx)
- [src/Components/DashboardPage/shared/NoUserSelectedPanel.tsx](../../src/Components/DashboardPage/shared/NoUserSelectedPanel.tsx)
- [src/Components/DashboardPage/FlightMigration.tsx](../../src/Components/DashboardPage/FlightMigration.tsx)
- [src/Components/DashboardPage/AllUsersTable/Table.tsx](../../src/Components/DashboardPage/AllUsersTable/Table.tsx)
- [src/Components/DashboardPage/AllUsersTable/DeleteConfirmModal.tsx](../../src/Components/DashboardPage/AllUsersTable/DeleteConfirmModal.tsx)
- [src/Components/DashboardPage/index.tsx](../../src/Components/DashboardPage/index.tsx)
- [src/Components/Common/ConfirmModalChrome.tsx](../../src/Components/Common/ConfirmModalChrome.tsx)

## Required changes

- [ ] Remove `shadow-sm` from `dashboardPanelClass`. Keep the 12 px radius and light border.
- [ ] Give Add User, Edit User, Reset Password, and Finished flight plans a gray panel header and 24 px body padding.
- [ ] Apply `dashboardTableHeadClass` and `dashboardTableCellClass` to the finished-flight table. Use `tabular-nums` for dates and completed-item counts.
- [ ] Format dashboard dates with a stable day/month/year or the existing admin formatter, and keep the full value readable.
- [ ] Raise Yes/No badges to `text-sm`, or keep them as compact captions only if they are secondary status chips. Prefer 16 px in table body cells.
- [ ] Allow long user names and emails to wrap, or expose the full value.
- [ ] Use English unauthorized copy on this English admin route.
- [ ] Use English close naming on the dashboard delete dialog. Keep the labelled close action.
- [ ] Keep All Users / All Roles gray headers, 16 px body, uppercase 14 px headers, blue selected nav, and English action links.

## Out of scope

- Changing Keycloak user APIs
- Migrated flight detail, which has [its own file](09-dashboard-flight-detail.md)

## Verification

- Open `/dashboard`. Visit All Users, Add User, All Roles, and Finished flight plans. Check empty, error, and form states.
- Confirm gray headers, 16 px body text, and 14 px uppercase table headers on the flight table.
- Follow [UI-rules.md](../UI-rules.md) section 6.
