# 7 - Installations

Status: Does not apply  
Rules: [UI-rules.md](../UI-rules.md) sections 2, 3, 5 (`/installations`), and 6

## Goal

Keep the current installations layout — neutral gray admin background, centered `max-w-4xl` content, shared admin heading, white installer card, and upload form — and bring colors, fields, buttons, and elevation onto the LIS admin/token rules.

## Current gaps

- Page background is `bg-gray-50`. Cards use `rounded-xl border-gray-200 shadow-sm`.
- Error banner uses `border-red-200 bg-red-50 text-red-700` instead of danger tokens.
- Download uses `bg-blue-700`. Upload uses `bg-blue-700`. Delete uses `bg-red-600`. Shared actions are `primary-button` and `danger-button`, primary `#1F73D9`.
- Version field is `rounded-md border-gray-300` without `inputClass` or a 2 px focus ring.
- Labels are one-off `text-sm font-medium text-gray-700` instead of `labelClass`.
- `AdminPageHeader` back control uses `shadow-sm` and has hover without `focus-visible`.
- Upload time has no `tabular-nums`.
- English wording on this route stays.

## Source files

- [src/Components/InstallationsPage/index.tsx](../../src/Components/InstallationsPage/index.tsx)
- [src/Components/InstallationsPage/LatestInstallerCard.tsx](../../src/Components/InstallationsPage/LatestInstallerCard.tsx)
- [src/Components/InstallationsPage/AdminUploadForm.tsx](../../src/Components/InstallationsPage/AdminUploadForm.tsx)
- [src/Components/Common/AdminPageHeader.tsx](../../src/Components/Common/AdminPageHeader.tsx)

## Required changes

- [ ] Keep `max-w-4xl`, the shared admin heading, English copy, and the existing loading / empty / upload / delete / error states.
- [ ] Use a light border on the white installer and upload cards. Reserve shadow for menus, dialogs, and overlays.
- [ ] Map page, text, border, and error colors to LIS tokens (`surface` / `text` / `border` / `danger`) while keeping a neutral admin background.
- [ ] Use `labelClass` and `inputClass` on the version field. Keep the file input labelled.
- [ ] Use `primary-button` for Download and Upload, and `danger-button` for Delete current installer. Keep the existing English titles.
- [ ] Add a visible focus ring to **Back to LIS**.
- [ ] Use `tabular-nums` on upload time.

## Out of scope

- Changing installer APIs or admin authorization
- Translating this route into Dutch

## Verification

- Open `/installations` as a signed-in user and as admin if upload is admin-only. Check loading, empty installer, fetch error, upload busy, and delete confirmation if present.
- Follow [UI-rules.md](../UI-rules.md) section 6.
