# 10 - Kaartlagenlijst and Ondergrond

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 4 (Map and side panels), and 6

## Goal

Keep the existing layer tree, visibility checkboxes, and basemap radios, and bring control size, keyboard access, focus, and Dutch names onto the map-workspace rules.

## Current gaps

- Ondergrond checkbox is `h-[12px] w-[12px]`. Basemap radios use `checkboxClass !h-3 !w-3`. Shared checkbox size is 16 px.
- Layer visibility checkboxes are native inputs without `checkboxClass`.
- Ondergrond expand/collapse is a clickable `div` with no button, `aria-expanded`, or focus ring. The chevron uses `text-gray-400` / `border-gray-400`.
- Layer parent toggles are icon-only buttons without `aria-label`, `aria-expanded`, or `focus-visible`.
- Basemap widget fallback and panel heading say **Basemap**. Thumbnail alt text is `` `${item.label} preview` ``.
- Captions and selected basemap row already use 16 px and soft-blue fill. Radios are already distinct from layer checkboxes.

## Source files

- [src/Components/HomePage/Body/Left/Common/KaartLegend/OndergrondHeader.tsx](../../src/Components/HomePage/Body/Left/Common/KaartLegend/OndergrondHeader.tsx)
- [src/Components/HomePage/Body/Left/Common/KaartLegend/BasemapOptionsList.tsx](../../src/Components/HomePage/Body/Left/Common/KaartLegend/BasemapOptionsList.tsx)
- [src/Components/HomePage/Body/Left/Common/KaartLegend/LayersList/Common/LayerItem.tsx](../../src/Components/HomePage/Body/Left/Common/KaartLegend/LayersList/Common/LayerItem.tsx)
- [src/Components/HomePage/Body/Left/Common/KaartLegend/LayersList/Common/ParentItemCheckbox.tsx](../../src/Components/HomePage/Body/Left/Common/KaartLegend/LayersList/Common/ParentItemCheckbox.tsx)
- [src/Components/HomePage/Body/Left/Common/KaartLegend/LayersList/Common/ParentItemToggle.tsx](../../src/Components/HomePage/Body/Left/Common/KaartLegend/LayersList/Common/ParentItemToggle.tsx)
- [src/Components/HomePage/Body/MapViewComp/BasemapWidget.tsx](../../src/Components/HomePage/Body/MapViewComp/BasemapWidget.tsx)
- [src/Components/HomePage/Body/MapViewComp/BasemapWidgetPanel.tsx](../../src/Components/HomePage/Body/MapViewComp/BasemapWidgetPanel.tsx)

## Required changes

- [ ] Use 16 px `checkboxClass` for Ondergrond, layer visibility, and parent visibility. Keep basemap choices as radios.
- [ ] Make Ondergrond and layer expand/collapse real buttons with Dutch names, `aria-expanded`, and visible focus. Keep expand/collapse distinct from the visibility checkbox.
- [ ] Replace gray chevron colors with shell caption/border tokens.
- [ ] Use **Ondergrond** (or the existing Dutch basemap wording) for the widget fallback, panel heading, and thumbnail alt text.
- [ ] Keep Kaartlagenlijst captions at 16 px and the selected basemap row fill.

## Out of scope

- Changing which layers are listed
- Restyling ArcGIS layer rendering

## Verification

- Open Kaartlagenlijst. Expand groups, toggle visibility, switch Ondergrond and basemap. Use keyboard only for expand, checkbox, and radio.
- Confirm 16 px controls and Dutch names at enlarged LIS scale.
- Follow [UI-rules.md](../UI-rules.md) section 6.
