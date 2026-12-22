# 6 - Bevragen

Status: Does not apply  
Rules: [UI-rules.md](../UI-rules.md) sections 2, 3, 5 (Other supported tools), and 6

## Goal

Give the current Bevragen placeholder the same panel heading, 16 px type, token colors, and calm status treatment as the other Tools screens, without inventing a query workflow that does not exist yet.

## Current gaps

- The whole panel is `p-3 text-[12px] text-gray-600`.
- The title is `font-semibold text-gray-800` instead of the standard side-panel heading or a 16 px card heading.
- There is no white bordered card, loading/empty pattern, or token surface.

## Source files

- [src/Components/HomePageTools/Bevragen/index.tsx](../../src/Components/HomePageTools/Bevragen/index.tsx)
- [src/constants/content.json](../../src/constants/content.json) — `layout.tabHeaders.bevragen`

## Required changes

- [ ] Keep the existing title from content and the current unavailable message, including the pointer to the layer panels. Fix the visible typo **legels** only if the content owner confirms the intended word (**lagen**).
- [ ] Raise title and body to 16 px. Use `shell-text` / `text` and `shell-caption` / `text-muted`.
- [ ] Place the status in a white `rounded-card` with a 1 px shell border, or in the standard panel body padding if the parent panel already provides the heading.
- [ ] Keep `role="status"`. Pair the unavailable state with text; do not rely on color alone.

## Out of scope

- Building the future query feature
- Changing Tools ribbon authorization

## Verification

- Open Bevragen from Tools. Confirm the title, unavailable message, and 16 px type in a 280–320 px panel.
- Follow [UI-rules.md](../UI-rules.md) section 6.
