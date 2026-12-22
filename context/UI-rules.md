# LIS UI rules

Use this file as the design reference for LIS web work on `new-style-tst`. It records the current design, the rules for new work, and the source files that define local variations. Sizes are CSS pixels at the default 100% LIS display scale unless a value explicitly uses another unit. Use repository-relative links when sharing this file with another tool.

[Design direction](#1-design-direction) · [Tokens](#2-tokens) · [Shared components](#3-shared-components) · [Map workspace](#4-map-workspace) · [Workflow and page inventory](#5-workflow-and-page-inventory) · [Verification](#6-before-delivering-a-ui-change)

## 1. Design direction

LIS is a light, map-first desktop application. Use white for controls and cards, cool off-white for the workspace chrome, and borders to separate adjacent regions. Let map data, selection, and the next action carry the visual emphasis. Use blue for primary actions and selection, red for destructive actions and errors, and amber for warnings. Use teal where it already identifies LIS icons or information tags.

Use consistent patterns for the same task across tabs. Preserve the original visible button titles and order unless the task explicitly changes them. Read Dutch workflow wording from [content.json](src/constants/content.json) or the owning component. Keep existing English wording in administration routes that use English. Keep icon, label, validation, state, and action connected to the same control. Reserve shadows for menus, dialogs, and overlays that sit above a surface.

Use [Tailwind tokens](tailwind.config.js) for component classes and [CSS variables](src/index.css) for CSS and ArcGIS overrides. Prefer shared components and the local style module that owns the affected screen. When a screen still has older styling, use its entry in the screen inventory to find the relevant code and scope any update to the requested work.

## 2. Tokens

| Purpose | Tokens and values |
| --- | --- |
| Brand and primary states | `primary` #1F73D9, `primary-hover` #1A62B9, `primary-muted` #E8F1FB, `primary-dark` #0D2E73 |
| Existing alternate brand colors | `primary-classic` #0070BC for legacy opt-in, `highlight` #00D9F2, icon teal `--lis-color-accent` #0F766E |
| Workspace backgrounds | `shell-surface` #FFFFFF, `shell-ribbon` #F8FAFC, `shell-border` #E2E8F0 |
| Workspace text | `shell-text` #1E293B, `shell-label` #334155, `shell-caption` #64748B, `shell-disabled` #94A3B8 |
| Workspace interaction | `shell-hover` #EAF2FA, `shell-control-hover` #F1F5F9, `shell-selected` #EFF6FF and `shell-selected-text` #1A62B9. Use #1F73D9 for the selected border. |
| Global surfaces and borders | `surface` #F5F5F5, `surface-sunken` #EDEDED, `field-disabled` #E0E0E0, `border` #D4D4D4, `border-strong` #A3A3A3 |
| Global text | `text` #1C1C1E, `text-muted` #6B7280, `text-disabled` #9CA3AF |
| Feedback | `danger` #D92626, `shell-danger` #B91C1C, `shell-danger-border` #DC2626, `warning` #FFA600. Warning card #FFFBEB, border #FDE68A, text #78350F. |
| Elevation | `shadow-jubilation` 0 3px 8px rgb(0 0 0 / 0.24), `overlay` rgb(0 0 0 / 0.35). Use a light border on flat white cards. |
| Radius | 6 px for small icon tiles and map chips, `rounded-control` 8 px, `rounded-card` 10 px, `rounded-panel` 12 px |
| Spacing | Ribbon steps 4, 6, 8, 10, 12 px. `lis-row` 8 px, `lis-card` 10 px, `lis-section` 12 px, `lis-outer` 16 px. Prefer 12 px inside workflow cards, 12 px between groups, and 8 px between actions. |

### Typography and display scale

- Use the system sans stack from [index.css](src/index.css). It starts with Apple system, BlinkMacSystemFont, Segoe UI and Roboto. Use the app monospace stack for code.
- Use `text-sm` for normal UI text. LIS defines it as **1rem / 1.375rem** or **16 px / 22 px** at default scale. Apply it to buttons, menu titles, field labels and values, flight-plan metadata, dates, and functional counts. Use weight 400 for values, 500 for labels and 600 for headings, action titles and selected items.
- `text-xs` is 14 px / 20 px at default scale. Reserve it for secondary captions, dense administration headings and the existing utility-tab captions. Standard side-panel headings use `text-lg`, 600 weight and a 24 px line height. Many headings *inside* workflow cards use 16 px / 22 px at 600.
- Use `tabular-nums` for counts, coordinates and time values that users compare. Format dates in Dutch workflow surfaces through the existing formatter. Allow long names to wrap. Where space requires truncation, keep the full value available.
- **Weergavegrootte** adjusts the root font size from 90% to 150% in 10-point steps. The default is 100% and the preference is stored as `lis-display-scale`. Preserve responsive `rem` sizing and the enlarged-UI layout rules. Browser zoom is independent. [Display scale](src/helpers/dom/displayScale.ts)

### Icons and motion

- Use the LIS icon registry for ribbon actions and existing product icons. Reuse the installed React icon set for utility controls. Mark the icon decorative when the same button has a label. Give each icon-only action a Dutch accessible name and a visible focus state. Keep a tooltip or title where the icon needs interpretation.
- Compact ribbon glyphs are 18 px. Small map glyphs are 18 px in 36 px control boxes. Search menus place 20 px glyphs in 36 px blue-tinted tiles. A workflow instruction card typically uses a 40 px tile with a 20–24 px glyph. Use color or icon shapes consistently for point, line, and polygon.
- Shared motion uses 280 ms and easing `cubic-bezier(0.4, 0, 0.2, 1)`. Fast shared motion is 200 ms and ribbon/control color transitions use 120 ms. Use the existing fade and short slide presets for overlays and panel transitions. Respect reduced motion and retain the forced-colors icon treatment. [Icon registry](src/Components/HomePage/Head/Common/lisIconRegistry.ts) · [Motion presets](src/helpers/motion/lisMotion.ts)

## 3. Shared components

| Element | Rules | Start here |
| --- | --- | --- |
| Form field | Put a 16 px label above a full-width control. Use `inputClass` and `labelClass`, an 8 px radius, a 1 px border and a visible 2 px focus ring. The base minimum is 36 px. Use 40 px for spacious workflow forms. Use the existing disabled fill and keep readable styling for values that are view-only. | [Form controls](src/Components/Common/FormComponents) |
| Checkboxes and radios | Choose native inputs with associated labels, visible checked and focus states and a comfortable labelled row. `checkboxClass` uses a 16 px control. Use a 40 px row for the shared Ja/Nee choice and 44 px for Alle vluchtplannen. | [Ja/Nee styling](src/Components/Common/EditPoint/addToPlanQuestionChrome.ts) · [All-plans checkbox](src/Components/Voorbereiding/RemoveFlightPlan/AllPlansCheckbox.tsx) |
| Primary and secondary actions | Use `primary-button` for the principal action and `secondary-button` for navigation or optional actions. `quiet-button` is available for dismissal. These primitives have 36 px minimum height and an 8 px radius. Apply a 40 px minimum where the workflow uses wider targets. Show disabled state when an action cannot proceed. | [Shared button CSS](src/index.css) |
| Destructive actions | Use `panel-action--danger` or a red link in a compact action surface and `danger-button` for the final destructive confirmation. Keep the wording and effect connected. Make the affected item visible in a confirmation before executing a destructive action. | [Confirm dialog](src/Components/Common/ConfirmModalChrome.tsx) |
| Action footers | Use an 8 px gap and a white footer with a top border and typically 12 px padding. Keep **Vorige** at the left when present and group the remaining actions on the right. Let the actions wrap at narrow widths. Keep the body scrollable above the footer. | [WizardButtonBar](src/Components/Common/Wizard/WizardButtonBar.tsx) · [Observation footer styles](src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/EditPointDetails/observationEditChrome.ts) |
| Section cards | Use white, a 1 px shell border and 10 px radius for new cards. Group related controls with one meaningful heading. Use the appropriate named component where the screen has its own spacing. | [Shared filter card](src/Components/Common/FilterPanelChrome.tsx) · [Panel styles](src/Components/HomePage/Body/Left/Common/leftPanelStyles.ts) |
| Flight-plan lists | Use white selectable cards with a soft-blue selected fill, blue border, and selection icon or check. Keep title, description, date, status and counts at 16 px where the full card calls for them. Dates and counts use tabular numbers. Keep the visual order and allow the header to wrap. Use name and date only in the simplified picker. | [Summary styling](src/Components/Common/flightPlanSummaryChrome.ts) · [Picker](src/Components/Common/FlightPlanPicker.tsx) |
| Filters | Use a white bordered card with stacked labels, 16 px controls and wrapping actions. Shared date/period filter cards use 16 px padding and spacing. Keep custom dates visible only for the selected custom period. In result lists, pair the search input with its existing icon and separate map/date filter control. | [FilterPanelChrome](src/Components/Common/FilterPanelChrome.tsx) · [Results filter layout](src/Components/Common/ScrollButtonsLayout.tsx) |
| Action menus | Use a compact white bordered surface, 10 px radius, 6 px inner padding and a raised shadow. Rows use 16 px semibold titles, a 36 px icon tile, an 8 px radius and at least 44 px height. Use hover fill and a visible inset focus outline. Keep descriptions available to assistive technology and use the original titles. See the search menu placement rules below. | [Search menu](src/Components/HomePage/Body/Left/Common/SearchedResultsTab/shared/SearchedResultsActionsMenu.tsx) · [Row actions](src/Components/Common/PanelActionButtons.tsx) |
| Dialogs | Use the shared white 12 px-radius panel and 35% black overlay. Standard and wide hosts cap width at 28rem and 36rem. Center the title in the confirmation header, keep a labelled close action, and let the action row wrap. Long content needs its own scrolling space. | [Dialog styles](src/Components/Common/modalStyles.ts) · [ConfirmModalChrome](src/Components/Common/ConfirmModalChrome.tsx) |
| Loading, empty, error and success | Keep the workflow context visible. Use calm loading bars or existing placeholders, distinguish empty selections from filtered empty results, and name what failed. Keep entered values on retry. Pair feedback color with text or a meaningful icon. Use live status for dynamic counts and recovery messages where appropriate. | [LoadingBars](src/Components/Common/LoadingBars.tsx) · [MapHealthNotice](src/Components/HomePage/Body/MapViewComp/MapHealthNotice.tsx) |
| Toasts | App-wide toasts appear top center for 4 seconds. They use white backgrounds, an 8 px radius, a #D4D4D4 border, 16 px text and the shared raised shadow. Success and error icons use primary and danger colors respectively. | [App](src/App.tsx) |

## 4. Map workspace

### Header, ribbon, search and account

- The top navigation is a white 44 px rail with a thin shell border. It contains **Creatie**, **Voorbereiding**, **Nabewerking**, **Tools** and **Timeslider**. A selected tab uses a blue 2 px underline and soft-blue fill. Search and the account control sit to the right on desktop.
- Keep the compact ribbon on the shell background. Desktop tools use a 36 px minimum height, icon plus title, compact padding and 6 px between tools in a group. Keep filter controls at the trailing edge when there is room. In **Voorbereiding**, size tools to their titles. At or below 100rem the current design places icons above their labels within the buttons. All nine actions should fit in one row at a 1366 px Chrome window at 125% browser zoom and default LIS display scale, with titles still at 16 CSS px. Preserve that row without horizontal scrolling or a Meer menu. At smaller widths or enlarged LIS scale, allow the layout to wrap.
- Creatie, Nabewerking and Tools use the same compact spacing. Existing CSS at 1200 CSS px or below can hide the two common filter labels outside Voorbereiding at the default display scale. Keep their accessible names. Enlarged LIS scale lets tabs and tool groups wrap to keep them usable.
- Keep the search field identifiable by its search icon and label. In the account dropdown, use the established user identity row, blue links, separate logout action and current percentage flanked by minus and plus controls for **Weergavegrootte**. The scale buttons are 36 px square with 16 px glyphs. The percentage is centered, semibold and tabular.

[Top navigation](src/Components/HomePage/Head/Common/Pages.tsx) · [Ribbon styles](src/Components/HomePage/Head/Common/ribbonStyles.ts) · [Search](src/Components/HomePage/Head/Search) · [Account controls](src/Components/HomePage/Head/Users)

### Map and side panels

- Keep the map as the primary workspace. The side panels use white surfaces, a thin edge border, a pale 36 px minimum header and a centred title with clearance for help and close controls. Keep the 48 px utility tab strip separate from the scrolled body. Its active tab uses a blue top border and soft fill.
- Use a flexible body with `min-h-0` and one vertical scroll region for each panel. Keep persistent footers outside that region. Allow long labels, buttons and metadata to wrap inside the panel. Shared resize code clamps the desired drawer width to at least 260 px and a maximum of the greater of 360 px or 60% of window width. Actual drawer allocation reserves the smaller of 240 px or 40% of workspace width for the map. When two drawers compete for less than 360 px of remaining room, use the existing panel switch behavior.
- Place the panel toggle, zoom and fullscreen controls in their established corners. Use 36 × 36 px white map chips with a 1 px shell border and 6 px radius. ArcGIS zoom stacks vertically below the panel toggle, with 36 px buttons and a divider. Keep the basemap thumbnail, attribution, and map interaction visible.
- Use the existing layer tree patterns for **Kaartlagenlijst** and **Ondergrond**. Keep expand/collapse, visibility checkboxes and basemap radio choices distinct. Apply a soft-blue selected row and keep captions readable.
- Ordinary map points use #1F73D9 at 12 px with a 1.5 px white outline. Ordinary polygons use a 12% blue fill and 2 px blue outline. Reuse geometry and layer symbology. Status, hover, selection, buffer, and other overlays have distinct existing colors.
- Use [map chrome](src/Components/HomePage/Body/MapViewComp/mapChromeStyles.ts) for ordinary floating popups. Keep **Padpuntdetails** at a preferred 300 px with a width cap tied to the map, 16 px labels and tabular values, a 36 px close button, and stacked field rows when the popup becomes too narrow. Keep hover chips compact and anchored to the relevant graphic. Use the map health notice for loading, session, layer or view failures, with retry when it is available.

[Panel sizing](src/Components/HomePage/Body/Common/workspacePanelLayout.ts) · [Resize limits](src/Components/HomePage/hooks/layout/sidebarResizeMath.ts) · [Layer list](src/Components/HomePage/Body/Left/Common/KaartLegend) · [Symbology](src/helpers/ArcGISHelpers/presentationSymbology.ts) · [Padpuntdetails styles](src/Components/HomePage/Body/MapViewComp/pathPointDetailsChrome.ts)

### Bottom tables

- Keep the table dock inside the map workspace. The configured compact and expanded fractions are 0.55 and 0.90, clamped to leave at least 180 px of map and 120 px of table. When the workspace is shorter than 300 px, the table takes 40% of the height. Preserve drag, collapse and close affordances.
- Keep the title, tab row and actions distinct from the rows. The active tab uses a white surface and blue underline. **Aandachtspunten**, **Geometrieën** and **Vluchtplan** appear when their counts are positive. Use 16 px for labels, counts and data cells. Use the shared density, focus treatment, and icons for filtering, starring, sorting, resizing, and row actions. Scope horizontal scroll to wide table content and keep columns aligned.
- Use the existing table frames and action components for both search-derived and workflow-driven tables. Keep headers sticky and use 36 px icon buttons. The table toolbar action menu opens above its trigger with a 320 px maximum width. Keep map highlighting synced to the table selection.

[Table sizing](src/Components/HomePage/Body/MapViewComp/bottomPanelSizing.ts) · [Table styling](src/Components/HomePage/Body/Bottom/bottomPanelClasses.ts) · [Map tables](src/Components/HomePage/Body/Bottom/PointsView) · [Table actions](src/Components/HomePage/Body/Bottom/ClickedTableFunctions)

### Resultaten and Zoekresultaten

- Use compact search/filter controls above scrollable lists. Keep result counts, previews, selected states and the appropriate empty feedback visible. In point rows, keep the established edit, delete, observation and add-to-plan actions in their compact panel or link treatment.
- In **Zoekresultaten**, apply the same compact menu style to overview actions, both group menus, both result-list menus and the selected flight-plan details menu. Anchor each menu below its header or group row and align it to the right inside its panel. Cap the width at the smaller of 360 px and the available width minus 8 px. Cap the height at the smaller of 55vh and 400 px and scroll vertically within it. Keep hover and focus visible and ensure every action can be reached in a 280 px panel.
- In both buffer flows use the shared **Bufferopties** card, with 40 px icon tile, stacked distances and units, inline validation and a wrapping footer. Place **Verwijderen** on the left and keep **Doorgaan** primary. Keep group scope and the return step connected to the entry point.
- In search-driven **Aandachtspunt toevoegen aan vluchtplan**, use the established plan card, compact search and selection count patterns for the existing steps. Keep the point-selection context visible during navigation.

[Resultaten](src/Components/HomePage/Body/Left/Common/ResultTab) · [Zoekresultaten](src/Components/HomePage/Body/Left/Common/SearchedResultsTab) · [Buffer styles](src/Components/HomePage/Body/Left/Common/bufferOptions/bufferOptionsChrome.ts)

## 5. Workflow and page inventory

Use the component listed for the specific flow to find exact local classes and compare states before editing. The shared dimensions above apply unless an existing pattern below specifies its own density.

### Creatie and Voorbereiding

| Section | Style and behavior to preserve | Source |
| --- | --- | --- |
| Aandachtspunt aanmaken | Present map selection and manual entry as clear actions. Use a blue icon tile and map instruction, search below the instruction, and clear selected and missing-location feedback. Show coordinate system and active RD or WGS84 pair in one card with labelled numeric values. Stack the pair when its fields cannot fit. Keep preview, details and footer actions visible. | [EnrichedAddPoint](src/Components/Voorbereiding/EnrichedAddPoint) |
| Tekengereedschap | Use compact selectable **Lijn** and **Veelhoek** tiles, with a distinct selection state and the existing geometry icons. Keep draw instructions beside the type choice and distinguish clear, save and cancel. | [DrawingTool](src/Components/Voorbereiding/DrawingTool) |
| Vluchten-template | Use one bordered card for the name, with a 40 px tile and full-width labelled field. Stack the tile above the field when necessary. Use an anchored **Volgende**, with a distinct pending state and inline error. Keep the template item step in the same list and footer pattern. | [TemplateFlight](src/Components/Voorbereiding/TemplateFlight) |
| Vluchtplan aanmaken | Present the existing template, attention-point and CSV/Excel options as related entry choices. Use the styled point, line and polygon rows in selection, with distinct icons and visible selection. Keep filtering and bulk selection above the list, with navigation in the footer. | [FlightPlan](src/Components/Voorbereiding/FlightPlan) |
| Vluchtplan hergebruiken | Use the full shared plan summary cards, keeping the date and optional description readable. Use the established point/geometry selection and preserve the copy action. | [ReuseFlightPlan](src/Components/Voorbereiding/ReuseFlightPlan) |
| Voorbereiding afronden and Aandachtspunt toevoegen | Use the shared simple name-and-date picker. Keep the warning for finalizing within that flow and show selection before progression. | [PrepareFlightPlan](src/Components/Voorbereiding/PrepareFlightPlan) · [AddPointsVluchtPlan](src/Components/Voorbereiding/AddPointsVluchtPlan) |
| Vluchtplan verwijderen | Use a full 44 px labelled **Alle vluchtplannen** row, selectable shared cards and distinct loading and empty states. A visible selection enables **Volgende** to the existing confirmation. | [RemoveFlightPlan](src/Components/Voorbereiding/RemoveFlightPlan) |
| Vluchtplaninformatie | Keep the plan list and details distinct. Use grouped editable fields and readable view-only values. Keep the map prominent when opening the compact tables. The duplicate form groups **Vluchtplan**, **Vluchtgegevens** and **Aanvullende gegevens**. Adding a new point uses the map/search card or manual coordinates card, with 132 px minimum per field when paired. Existing point/geometry selection follows shared list and footer patterns. | [ViewPlan](src/Components/Voorbereiding/ViewPlan) |
| Map point selection and follow-up | Use compact details and edit actions. For add-to-plan, show the Ja/Nee question as a labelled radio group, draw instructions and selection count for Ja, then destination cards. Display success with the actual destination. Distinguish removal confirmation from a list action. | [SelectedPoint](src/Components/Voorbereiding/SelectedPoint) · [SelectedPointTabs](src/Components/Voorbereiding/SelectedPointTabs) |

### Nabewerking

| Section | Style and behavior to preserve | Source |
| --- | --- | --- |
| Vluchten zoeken | Use a compact searchable list of full flight cards. In the selected flight screen show its name and available details in a summary card. Group **Waarnemingen**, **Vlucht bewerken** and **Vliegroute exporteren** as the workflow actions. Keep **Vorige** separate at the left where present. | [VluchtenZoeken](src/Components/Nabewerking/VluchtenZoeken) |
| Waarnemingen and Wijzig aandachtspunt | Use compact selectable point/line/polygon cards. Keep the photo count with the image icon at the right when present. Show details in separate flight and observation cards with readable values and a wrapping footer. Keep the replacement filter, selected treatment and map highlight. | [Waarnemingen](src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen) |
| Foto's | Use the common photo panel and viewer for point and geometry observations. Preserve previews, the image navigation and the context that links the photo to its observation. Keep loading and no-photo states readable. | [Photo components](src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/common/Foto) |
| Vlucht bewerken and Vliegroute exporteren | Use the grouped flight fields and compact export controls for their respective forms. Keep existing action labels, selection and validation. | [EditFlight](src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/EditFlight) · [VliegrouteExporteren](src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/VliegrouteExporteren) |
| Waarnemingsrapport aanmaken | Keep the flight, observation/report inputs and output steps clear. Use selectable cards, concise summaries, and visible loading and status near the action they describe. | [CreateReport](src/Components/Nabewerking/CreateReport) |
| Vluchtplanstatus aanpassen | Use compact flight selection and clearly labelled status choices, keeping the current and proposed states distinguishable. Use the existing confirmation for the final action. | [ChangeFlightPlanStatus](src/Components/Nabewerking/ChangeFlightPlanStatus) |

### Tools, Timeslider and supporting views

| Section | Style and behavior to preserve | Source |
| --- | --- | --- |
| E-maillijst bewerken | Keep add, edit and delete as distinct operations. Use compact rows for names/addresses, labelled fields in forms and the existing confirmation for removal. | [Emailijst](src/Components/HomePageTools/Emailijst) |
| Aandachtspunten verwijderen | Use compact selectable rows, lightweight item actions and a distinct bulk-delete action. Preserve filter, result states and follow-up edit, plan, geometry and confirmation layouts. | [AandachtspuntenVerwijderen](src/Components/HomePageTools/AandachtspuntenVerwijderen) |
| Geometrie bewerken | Preserve distinct line and polygon choices and the selected geometry context. Keep editing controls and map feedback aligned with the drawing patterns. | [EditGeometry](src/Components/HomePageTools/EditGeometry) |
| Startgebied and Exporteer kaart | **Startgebied** is a direct ribbon action that moves the map to the initial area. **Exporteer kaart** keeps the map behind a shared scrollable dialog with labelled settings, a loading step, and the final download action. | [Tools entry points](src/Components/HomePage/Head/handleToolsTabClick.ts) · [Exporter](src/Components/HomePageTools/Exporter) |
| Other supported tools | Apply the same form, selection and feedback primitives to the existing query, upload and layer-add flows wherever their authorized entries are exposed. Use existing labels and step structure. | [Bevragen](src/Components/HomePageTools/Bevragen) · [Uploaden](src/Components/HomePageTools/Uploaden) · [ToevoegenKaartlagen](src/Components/HomePageTools/ToevoegenKaartlagen) |
| Timeslider on the map | Keep date endpoints easy to read and edit alongside the range. Use the scoped date picker styles, selected blue dates, bounded range and dedicated loading shell. Ensure date pickers can open without clipping under the header. | [Timeslider header components](src/Components/HomePage/Head/timeslider) · [Calendar CSS](src/index.css) |
| Sign-in and session | The sign-in card is centered over a dimmed map. It uses a white 12 px-radius panel, 6 px top accent stripe, existing branding and primary sign-in control. Operational map/session feedback uses the compact notice pattern. | [Login overlay](src/Components/HomePage/Body/Common/LoginBannerOverlay.tsx) · [Login card](src/Components/HomePage/Body/Common/LoginBannerCard.tsx) |

### Other website routes

| Route | Current visual system | Source |
| --- | --- | --- |
| `/images` | Timeslider photo detail. Use the wrapping white header with 56 px minimum height, 16 px titles and a labelled return link. Keep the image as the main region, with the shared filter/range controls and a 144 px photo selection tray. Thumbnails use a 96 px width and the selected thumbnail has a primary border and ring. Preserve the main image's aspect ratio, navigation and login-required state. | [Timeslider image view](src/Components/TimesliderItemDetailPage) |
| `/dashboard` | Administration uses `surface-sunken` for the page, white 12 px-radius panels, gray panel headers, and 24 px panel body padding. Table body text is 16 px and uppercase header text is 14 px. Admin navigation uses bordered blue selected states and conventional link actions for table operations. | [Dashboard styles](src/Components/DashboardPage/dashboardStyles.ts) |
| `/dashboard/flight/:id` | Migrated flight detail uses the existing dashboard family. Keep original flight metadata and its data sections readable and preserve the dashboard navigation. | [MigratedFlightDetail](src/Components/DashboardPage/MigratedFlightDetail.tsx) |
| `/installations` | Neutral gray admin background and centered `max-w-4xl` content. Use the shared admin heading, white installer card and upload form, with explicit loading, upload, delete and error states. | [Installations](src/Components/InstallationsPage) |
| `/devices-updates` | Neutral admin page and a white bordered, rounded device table. Table scrolling stays inside its card. Keep device state, pending actions and errors distinct. These existing dense admin row actions use `text-xs` (14 px). For new or updated ordinary actions use the shared 16 px default unless a task calls for the existing compact admin treatment. | [Device updates](src/Components/DevicesUpdatesPage) · [Shared admin heading](src/Components/Common/AdminPageHeader.tsx) |

## 6. Before delivering a UI change

1. Open the affected route through its normal entry point. Check applicable loading, empty, selected, disabled, error, success and busy states. Use mock data to exercise destructive confirmations.
2. Check the desktop layout and a 280–320 px side panel. Open menus near the panel edges and verify the last item is reachable. Check a short window, long labels, and the action footer. Keep scrolling within the relevant list, menu or table.
3. Check **Voorbereiding** in a 1366 px Chrome window at 125% zoom with the LIS preference set to 100%. Check the changed screen at the enlarged LIS display setting too. Verify actual font size and button titles in the browser.
4. Check keyboard reachability, visible focus, accessible names, and selected/expanded states. Verify reduced-motion and forced-color treatment where the change affects them. Pair status colors with text or an icon that conveys the state.
5. Verify the existing action and its result together. Check map selection, table resizing, search scope, popup positioning and cancellation where relevant. Update this file when an intentional design rule changes and link the owning component.
