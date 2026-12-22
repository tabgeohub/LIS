# 20 - Vluchten zoeken

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Vluchten zoeken), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md)

## Goal

Keep the searchable flight list, selected-flight summary, and grouped workflow actions, and bring empty-state type, search chrome, and shared flight cards onto the rules.

## Current gaps

- Empty copy **Er zijn geen vluchtplannen om te bekijken.** uses `text-[12px]`. Empty-state text is 16 px.
- Search uses the shared `ScrollButtonsLayout` slate / `rounded-md` field.
- Selected-flight loading overlay uses `shadow-sm`. Overlay elevation is `shadow-jubilation`.
- `.flight-plan-card` still uses 8 px radius and `bg-blue-50` selected fill.
- Step 2 already shows the flight summary card, groups **Waarnemingen**, **Vlucht bewerken**, and **Vliegroute exporteren**, and keeps **Vorige** left.

## Source files

- [src/Components/Nabewerking/VluchtenZoeken/Steps/Step1/index.tsx](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step1/index.tsx)
- [src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/index.tsx](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/index.tsx)
- [src/Components/Common/ScrollButtonsLayout.tsx](../../src/Components/Common/ScrollButtonsLayout.tsx)
- [src/index.css](../../src/index.css) — `.flight-plan-card`

## Required changes

- [ ] Raise empty-state copy to `text-sm`. Distinguish no flights from a filtered empty list if both states exist.
- [ ] After shared search and flight-card work, confirm the list uses 16 px card text, 10 px cards, and token selected fill.
- [ ] Use `shadow-jubilation` on the loading overlay if the overlay stays.
- [ ] Keep the selected-flight summary and grouped actions. Keep **Vorige** separate on the left.

## Out of scope

- Changing flight search queries
- Observation edit, which already follows the rules

## Verification

- Open Nabewerking → Vluchten zoeken. Check loading, empty, filtered empty, selected flight, and back.
- Follow [UI-rules.md](../UI-rules.md) section 6.
