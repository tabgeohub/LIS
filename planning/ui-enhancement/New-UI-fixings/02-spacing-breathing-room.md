# 02 — Spacing breathing room

**Status:** complete  
**Priority:** High  
**Best after:** [01-surface-hierarchy.md](./01-surface-hierarchy.md)

## Goal

Keep a compact desktop shell, but **put air back** where the first pass made things feel cramped — especially ribbon items, panel action rows, and section gaps.

## Problem

Density went too far in places:
- Ribbon icon/label cells feel tight
- Left panel action buttons sit too close
- Header ↔ content / section gaps feel squeezed
- Harder to scan and click comfortably

## Target spacing rules

Use existing tokens from `tailwind.config.js` where possible:

| Context | Prefer |
|---------|--------|
| Ribbon item padding | `p-ribbon` / `p-ribbon-md` (not only `ribbon-xs`) |
| Ribbon item gap | `gap-ribbon` or `gap-ribbon-md` |
| Panel section stack | `gap-lis-section` (12px) between blocks |
| Panel outer padding | `p-lis-outer` or `p-lis-section` on body |
| Button groups in panel | `gap-lis-row` / `gap-2` minimum; wrap with comfortable row gap |
| Wizard button bar | padding so actions don’t stick to edges |
| Bottom tab items | horizontal padding so labels aren’t cramped |

**Rule of thumb:** compact ≠ touching. If two controls look stuck together, add 4–8px.

## Likely files to touch

- `CommonTabBtn.tsx` + ribbon containers (`HeaderButtons`, `HeadButtons*`)
- Left `Layout` + wizard button bars / action rows in Nabewerking “Vluchten zoeken”
- `WizardButtonBar.tsx` / `wizardButtonBarClass.ts`
- Shared `.primary-button` / `.secondary-button` horizontal padding in `index.css` if too tight
- Filter group / bottom tabs

## Screenshot-driven hotspots (from review)

- Nabewerking ribbon tool cells
- Left panel actions: Vorige / Waarnemingen / Vlucht bewerken / Vliegroute exporteren / Annuleren
- Space under panel title before content
- Bottom “Kaartlagenlijst” / “Vluchten Zoeken” tab bar

## Implementation checklist

- [x] Increase ribbon item padding/gap slightly; re-check all 4 page ribbons
- [x] Add gap/padding to left panel action button rows
- [x] Restore section spacing inside panel body
- [x] Ensure modal/wizard footers have edge padding
- [x] Avoid growing total header height more than needed (map still matters)
- [x] Visual check at typical laptop width

## Acceptance criteria

- [x] Ribbon labels readable and not cramped
- [x] Panel actions easy to click / visually separated
- [x] UI feels airier without returning to the old tall wasteful chrome
- [x] No overlap/clipping of Dutch labels

## Do not

- Jump to iPad-scale 52px controls
- Add huge empty regions that shrink the map for no reason
- Use inconsistent random `p-1` / `p-5` — prefer lis-/ribbon- tokens
