# New UI Fixings

Follow-up fixes after the first iOS-theme pass on the website.

## Why this folder exists

The initial enhancement applied iOS tokens and restyled shell/controls, but review of before/after screenshots showed:

1. **Too much gray** — surfaces feel dull / gray-on-gray
2. **Spacing too tight** — some areas need breathing room again
3. **iOS look still weak** — not enough filled primary / selected language in places

These markdowns are **fix-only plans**. Implement in other chats, one file at a time.

## Locked rules (unchanged)

- iOS = look & feel source of truth
- Primary = `#1F73D9`
- Keep ribbon IA, labels, click paths
- Desktop density (not iPad 52px), but **not crushed**

## Fix index

| # | File | Focus | Priority |
|---|------|--------|----------|
| 00 | [00-overview.md](./00-overview.md) | Goals, status, order | — |
| 01 | [01-surface-hierarchy.md](./01-surface-hierarchy.md) | White content vs gray rails only | High |
| 02 | [02-spacing-breathing-room.md](./02-spacing-breathing-room.md) | Restore padding/gaps where cramped | High |
| 03 | [03-ios-visual-strength.md](./03-ios-visual-strength.md) | Stronger primary/selected/button language | High |
| 04 | [04-panel-and-ribbon-polish.md](./04-panel-and-ribbon-polish.md) | Nabewerking / left panel specifics from screenshots | Medium |
| 05 | [05-verification.md](./05-verification.md) | Accept the fix pass | Final |

## How to implement

1. Read `00-overview.md`
2. Implement one fix file
3. Update status in `00-overview.md`
4. Re-check against before/after screenshots (Nabewerking + Vluchten zoeken panel)

## Related

- Parent plan: `../README.md`
- Tokens: `../token-map.md`
- iOS rules: `../findings-ios-alignment.md`
- Baselines: `../screenshots/before/`
