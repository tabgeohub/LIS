# Geometry observation footer

## Current gap

In **Nabewerking → Vluchten zoeken → Waarnemingen**, the geometry edit footer renders **Vorige**, **Foto's**, and **Opslaan** in a horizontal scroller. The [shared footer and observation rules](../UI-rules.md#3-shared-components) call for actions to wrap and the form body to scroll above them.

## Planned change

- Use the shared observation footer layout or its wrapping pattern. Keep **Vorige** at the left and group **Foto's** and **Opslaan** at the right when space permits. Preserve their order and use the standard 8 px action gap.
- Give the footer enough space to grow when the actions wrap. Keep the final form fields reachable above it in short windows.
- Keep the existing previous-step, photo navigation, validation, and save handlers connected to their current buttons.

## Source files

- [Geometry edit buttons](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/EditGeometryDetails/Actions/Buttons.tsx)
- [Geometry observation form and footer mount](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/EditGeometryDetails/Actions/Form/index.tsx)
- [Shared form and footer layout](../../src/Components/Common/ScrollButtonsLayout.tsx)
- [Point observation footer styles](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/EditPointDetails/observationEditChrome.ts)

## Acceptance checks

- [ ] In a full-width panel, the buttons keep their existing titles and order, with **Vorige** on the left.
- [ ] At 280–320 px, at enlarged LIS scale, and in a short window, the actions wrap when needed and remain reachable. The footer has no horizontal scrolling and the last form field stays visible when scrolled into view.
- [ ] Tab through the actions and exercise **Vorige**, **Foto's**, and **Opslaan** through the geometry observation flow. If the shared layout changes, spot-check a second workflow using it. Follow the [UI verification checklist](../UI-rules.md#6-before-delivering-a-ui-change).
