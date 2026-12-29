# Voorbereiding ribbon titles

## Current gap

The planning ribbon CSS displays compact labels at all widths where a short version exists. Examples include **Hergebruiken** and **Aandachtspunt toevoegen**. The full titles remain in the tooltip and accessible name. The [design direction](../UI-rules.md#1-design-direction) calls for preserving visible titles, and the [ribbon rule](../UI-rules.md#header-ribbon-search-and-account) specifies a nine-action row at a 1366 px Chrome window, 125% browser zoom, and 100% LIS display scale. The source review confirmed the label swap. The nine-action fit still needs a browser check.

## Planned change

- Use the original Dutch titles from `content.json` as the visible default. Preserve the current action order and trailing filters.
- At or below 100rem, keep icons above the labels and allow long titles to wrap inside their buttons. Measure the ribbon at the required viewport before changing spacing. Keep title text at 16 CSS px at 100% LIS display scale.
- If the full titles and nine-action layout cannot both fit at the required viewport, record the measured result and decide whether a compact-label exception belongs in [UI-rules.md](../UI-rules.md). Document the specific widths and titles if that exception is approved.

## Source files

- [Voorbereiding ribbon composition](../../src/Components/HomePage/Head/HeadButtonsVoorbereiding.tsx)
- [Ribbon label rendering](../../src/Components/HomePage/Head/Common/RibbonToolBtn.tsx)
- [Compact label definitions](../../src/Components/HomePage/Head/Common/ribbonCompactLabels.ts)
- [Original Dutch titles](../../src/constants/content.json)
- [Ribbon rules and breakpoints](../../src/index.css)

## Acceptance checks

- [ ] At a 1366 px Chrome window with 125% browser zoom and 100% LIS display scale, verify that all nine actions are visible in one row with 16 CSS px titles and no horizontal scrollbar or **Meer** menu.
- [ ] At a wider viewport, verify the full visible titles and trailing filters. At narrower widths and enlarged LIS display scale, verify that the ribbon wraps without clipping labels or focus indicators.
- [ ] Verify title, keyboard focus, action order, and opening behavior across the planning ribbon. Follow the [UI verification checklist](../UI-rules.md#6-before-delivering-a-ui-change).
