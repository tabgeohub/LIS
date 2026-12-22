# 8 - Device updates

Status: Does not apply  
Rules: [UI-rules.md](../UI-rules.md) sections 2, 3, 5 (`/devices-updates`), and 6

## Goal

Keep the device-updates page as a neutral admin screen with a white bordered table and compact 14 px row actions, and bring page chrome, colors, focus, and the unauthorized gate onto the LIS rules.

## Current gaps

- Unauthorized copy is Dutch: “U bent niet geautoriseerd om deze pagina te bekijken.” The rest of the route is English. Admin routes keep existing English wording.
- Page and table use `bg-gray-50`, `text-gray-*`, `divide-gray-200`, and `shadow-sm`.
- Error banner uses `red-50` / `red-700`.
- Reset / Check Status / Update are one-off `rounded-md` fills (`amber-100`, `gray-100`, `blue-700`) without focus-ring classes. Existing dense `text-xs` on those row actions is allowed. New ordinary actions use 16 px unless the compact admin treatment is kept on purpose.
- Counts and timestamps have no `tabular-nums`.
- `AdminPageHeader` back control uses `shadow-sm`.

## Source files

- [src/Components/DevicesUpdatesPage/index.tsx](../../src/Components/DevicesUpdatesPage/index.tsx)
- [src/Components/Common/AdminPageHeader.tsx](../../src/Components/Common/AdminPageHeader.tsx)
- [src/Components/DevicesUpdatesPage/deviceStatusLabels.ts](../../src/Components/DevicesUpdatesPage/deviceStatusLabels.ts)

## Required changes

- [ ] Keep English labels, the white rounded table, in-card horizontal scroll, and distinct device state, pending count, last error, loading, and empty copy.
- [ ] Keep existing Reset / Check Status / Update at `text-xs` if they remain the dense admin row actions. Give them token colors, 8 px radius, and visible focus.
- [ ] Replace gray/red utilities with LIS tokens. Use a light card border.
- [ ] Use `tabular-nums` for pending counts and last-checked / last-seen times.
- [ ] Change the unauthorized gate to English so the route stays in one language, for example “You are not authorized to view this page.”
- [ ] Add focus treatment to **Back to LIS**.

## Out of scope

- Changing device-agent APIs or polling
- Raising the existing compact row actions to 16 px unless a later task asks for ordinary action size

## Verification

- Open `/devices-updates` unauthorized and as admin. Check loading, empty, error, pending, and busy row actions.
- Follow [UI-rules.md](../UI-rules.md) section 6.
