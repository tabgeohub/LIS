# 04 — Panel & ribbon polish (screenshot hotspots)

**Status:** complete  
**Priority:** Medium  
**Depends on:** [01](./01-surface-hierarchy.md), [02](./02-spacing-breathing-room.md), [03](./03-ios-visual-strength.md)

## Goal

Apply the surface/spacing/iOS-strength rules to the **exact places** reviewed in before/after screenshots (Nabewerking + Vluchten zoeken left panel + map popup context).

## Screenshot context

**Before → After review scene:**
- Page: Nabewerking
- Ribbon: Vluchten Zoeken selected; Filter group present
- Left panel: “Vluchten zoeken” with flight detail + action buttons
- Bottom tabs: Kaartlagenlijst / Vluchten Zoeken
- Map popup with attention-point actions

## Hotspot checklist

### Ribbon (Nabewerking)

- [x] Group containers not heavy gray boxes — white/light with thin `border-border`
- [x] Selected “Vluchten Zoeken” uses primary + `primary-muted`
- [x] Filter tools aligned/spaced like Nabewerking tools
- [x] Group labels (“Nabewerking”, “Filter”) readable, not cramped

### Left panel “Vluchten zoeken”

- [x] White body; gray only header/footer if used
- [x] Title row: clear hierarchy, comfortable padding, close/collapse easy to hit
- [x] Action row (Vorige, Waarnemingen, Vlucht bewerken, Vliegroute exporteren, Annuleren):
  - secondary/primary button styles
  - wrap/gap so buttons don’t collide
  - Annuleren visually secondary or quieter (not competing with main actions)
- [x] Bottom tabs comfortable padding; active tab uses primary tint

### Map-adjacent (light touch)

- [x] Zoom controls remain usable; optional chip styling if already custom
- [x] Popup: only polish app-owned styles — don’t break Esri popup structure

## Likely files

- `HeadButtonsNabewerking.tsx` + `CommonTabBtn.tsx`
- Left Layout + Nabewerking “Vluchten zoeken” / search-flights panel components (locate via grep `Vluchten zoeken`)
- Bottom tab components under `Body/Left/Common`
- Any shared action row used by flight detail panels

## Acceptance criteria

- [x] Same Nabewerking scene looks lighter, airier, more “iOS blue”
- [x] Panel actions are clearly buttons, well spaced
- [x] No functional regressions opening/closing panel or selecting ribbon tools

## Do not

- Redesign the Vluchten zoeken workflow steps
- Hide Filter tools or rename anything
