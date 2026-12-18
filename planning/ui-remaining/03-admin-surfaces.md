# P2 · Admin surfaces

[Plan](00-start-here.md) · [Verification](04-verification.md)

**Goal** — Bring Dashboard, Installations, and DevicesUpdates onto the same button and table language as the viewer, without changing admin APIs or role checks.

**Gate:** Do not start this package until open decision 2 in [00](00-start-here.md) confirms these pages belong on `new-style-tst`.

## Shared rules

- Reuse `primary-button`, `secondary-button`, `quiet-button`, `danger-button`.
- Prefer existing [`dashboardStyles.ts`](../../src/Components/DashboardPage/dashboardStyles.ts) and extend it instead of inventing a second admin theme.
- Keep identifiers, role values, and user-entered data unchanged.
- Never show a request failure as an empty dataset.

## 1. Dashboard tables

- [ ] Start with [`AllUsersTable`](../../src/Components/DashboardPage/AllUsersTable/) and flight migration list/detail views.
- [ ] Compact rows, sticky headings inside the scrolling table, clear column alignment, textual statuses.
- [ ] Make active sort/filter criteria explicit where supported; retain page and query when returning from an edit.
- [ ] Suggested Dutch UI labels where English leftovers remain: **Gebruikersnaam**, **E-mailadres**, **Rollen**, **Actief**, **Acties**, **Bewerken**, **Wachtwoord opnieuw instellen**.
- [ ] Distinguish **Geen gebruikers gevonden** (filtered empty) from **Gebruikers konden niet worden geladen** (failure), with **Filters wissen** or **Opnieuw proberen**.

## 2. Installations and DevicesUpdates

- [ ] Replace raw `bg-blue-700` / one-off button chrome with shared button classes.
- [ ] Keep route permissions and loading/failure states honest.
- [ ] Check direct-route login, no-access, loading, and failure states.

## 3. Login polish (only if still needed)

- [ ] Re-check [`LoginBannerCard`](../../src/Components/HomePage/Body/Common/LoginBannerCard.tsx) emblem at 100% and 200% zoom.
- [ ] Reduce backdrop blur only if it obscures context or adds lag.
- [ ] Keep the sign-in action dominant; do not flash the signed-out card during a live session check.

**Done when** — Admin and ordinary roles can open users, migration, installations, and devices without old blue button chrome, and failures are labeled as failures.
