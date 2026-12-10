# Cursor implementation prompt — LIS UI modernization

You are a senior frontend engineer and UX designer working on LIS, a Dutch government GIS / flight-planning web application. Implement a coherent modernization of the existing application, not a replacement app. Preserve the existing Dutch language, ribbon workflow, GIS map, business rules, permissions, data, and all currently supported functions.

## 1. Inspect the repository first

Before editing, identify the frontend framework, styling system, component library, GIS SDK, design tokens, navigation/ribbon components, action definitions, map widgets, responsive behavior, accessibility conventions, translations, and existing tests. Locate the Voorbereiding, Nabewerking, Tools and Timeslider tabs and the shared Filter group. Find the code that controls tool availability, selection and map symbology. Do not assume React, Angular, Vue, Tailwind, ArcGIS SDK version, or a particular state-management approach. Reuse the project's actual architecture. If the organization has a mandatory design system, typography, accessibility standard or map symbology, preserve it and adapt the proposals below accordingly. Identify the affected files and outline a short implementation plan, then implement the changes in the same session. Do not stop at a proposal.

## 2. Visual direction and design tokens

Use a modern duotone enterprise GIS aesthetic: practical, calm, readable, visually distinctive, not a consumer dashboard. Preserve map-first layout. Use these as proposed default tokens, adapting to mandatory project branding if present:

- Primary/action blue: #1F73D9; icon accent teal: #0F766E.
- Main text: #1E293B; tool labels: #334155; secondary labels: #64748B.
- Surface: #FFFFFF; subtle ribbon background: #F8FAFC; borders/dividers: #E2E8F0.
- Hover surface: #F1F5F9; selected surface: #EFF6FF; selected border: #93C5FD.
- Destructive interaction: #DC2626; warning: #D97706. These are UI semantic colors, not additional colors in the supplied SVG files. Verify text contrast for all states and darken colors when needed; do not assume a hex value is compliant.
- Prefer existing mandated typeface; otherwise Inter or Segoe UI using existing local fonts/system fallback. Do not introduce external font CDNs. Base 14px, navigation 14px/600, ribbon labels 12–13px/500, group labels 12px/600, panel headings 18–20px/600. Use comfortable line height and consistent 4px-based spacing. Avoid heavy borders, gradients, glassmorphism, decorative shadows, oversized cards and unnecessary animation.

Centralize these tokens using the existing theme mechanism, avoid duplicate scattered literals, and keep changes scoped so unrelated screens are not accidentally restyled.

## 3. Integrate the supplied SVG icon library

Use the accompanying `lis-svg-icons.zip` (extract it first, or locate the already extracted files). Copy the SVGs into the project's established asset directory, retaining the group folders and filenames if possible. If the ZIP is not available inside the workspace, ask for its location or report that blocker rather than silently substituting unrelated icons. The 23 core SVG assets and 8 optional map control icons have a 24×24 viewBox, transparent background, at most 3 SVG graphical elements, and blue/teal flat colors. Do not rasterize them. Use a shared reusable icon renderer or the current icon component; integrate in the framework's idiomatic way. Avoid dangerous raw SVG injection; these are trusted local assets. Ensure stable sizing, no layout shift, and no unnecessary asset requests. Use `aria-hidden="true"` for decorative icons with visible labels, or accessible Dutch names for icon-only controls. Use an actual button for actions. Keep fixed two-color icons for default/hover/selected states; use the existing icon-state mechanism or a scoped grayscale/opacity treatment for disabled icons. If inline SVG is appropriate, map blue/teal to theme variables or currentColor for forced-colors support. Do not rely solely on icon color to communicate state.

Map action identifiers to assets using actual existing handlers (not label-text matching where stable IDs exist):

| Existing tab/action | SVG relative path |
|---|---|
| Voorbereiding tab | navigation/tab-voorbereiding.svg |
| Nabewerking tab | navigation/tab-nabewerking.svg |
| Tools tab | navigation/tab-tools.svg |
| Timeslider tab | navigation/tab-timeslider.svg |
| Aandachtspunt aanmaken | voorbereiding/voorbereiding-aandachtspunt-aanmaken.svg |
| Tekengereedschap | voorbereiding/voorbereiding-tekengereedschap.svg |
| Vluchten-template | voorbereiding/voorbereiding-vluchten-template.svg |
| Vluchtplan aanmaken | voorbereiding/voorbereiding-vluchtplan-aanmaken.svg |
| Vluchtplan hergebruiken | voorbereiding/voorbereiding-vluchtplan-hergebruiken.svg |
| Vluchtplan voorbereiding… | voorbereiding/voorbereiding-vluchtplan-voorbereiding.svg |
| Aandachtspunt toevoegen aan… | voorbereiding/voorbereiding-aandachtspunt-toevoegen.svg |
| Vluchtplan verwijderen | voorbereiding/voorbereiding-vluchtplan-verwijderen.svg |
| Vluchtplan informatie | voorbereiding/voorbereiding-vluchtplan-informatie.svg |
| Vluchten zoeken | nabewerking/nabewerking-vluchten-zoeken.svg |
| Waarnemingsrapport aanmaken | nabewerking/nabewerking-waarnemingsrapport.svg |
| Vluchtplanstatus aanpassen | nabewerking/nabewerking-vluchtplan-status.svg |
| E-maillijst bewerken | tools/tools-emaillijst-bewerken.svg |
| Aandachtspunten verwijderen | tools/tools-aandachtspunten-verwijderen.svg |
| Startgebied | tools/tools-startgebied.svg |
| Exporteer kaart | tools/tools-exporteer-kaart.svg |
| Geometrie bewerken | tools/tools-geometrie-bewerken.svg |
| Aandachtspunten filteren | shared/filter-aandachtspunten.svg |
| Herstel filter | shared/filter-herstel.svg |

The map-controls folder contains optional icons for zoom in/out, layers, basemap, fullscreen, legend, side panel toggle, and ribbon collapse. Use these only when the corresponding behavior exists or can be implemented safely with the existing SDK; no dummy buttons. Reuse `tools-startgebied.svg` if it matches the existing extent reset. Timeslider ribbon contents were not shown in the screenshots; inspect the real implementation, retain every existing action, and apply the same icon and typography design system. If additional icons are needed, author lightweight matching SVGs using the same 24×24 viewBox, blue/teal palette, rounded 1.8–2.4px stroke, simple visual metaphor, transparent canvas, and at most 3 graphical elements.

## 4. Navigation and ribbon

Keep the four current navigation tabs and their order. Add a simple 18–20px icon to the left of each label, aligned vertically. Use an understated tab strip, active blue text and a 2–3px underline, optional pale-blue active surface, dark readable inactive text, and an unmistakable keyboard focus indicator. Keep search and user/profile actions aligned at the right; retain current behavior, search scope and authentication. Improve search affordance without duplicating search in the map unless a separate existing location-search feature warrants it. Maintain semantic tab roles, selected state, and existing keyboard navigation.

Replace the heavy card-per-group appearance with one coherent ribbon surface, subtle vertical group separators, aligned group captions and generous but compact spacing. Retain the functional groups and current action order: Voorbereiding has Creatie, Voorbereiding and Filter; Nabewerking has Nabewerking and Filter; Tools has Tools and Filter. Reuse the same Filter component and icons in each tab. Prefer a stable filter location at the trailing edge when desktop space permits and it does not create accessibility or overflow problems. At narrow widths use an accessible overflow or horizontal scroll strategy, not clipped or missing tools. Keep the map visible and avoid increasing the ribbon height unnecessarily. If suitable, add a collapsible ribbon that preserves access to tools and restores focus appropriately.

Make the tool buttons coherent: render SVG icons at 24–28px (20px in compact mode), desktop tool width roughly 88–112px with responsive adjustment, label 12–13px medium weight, 2-line wrapping, 4–8px icon/label gap, 6–8px radius and comfortable click targets. Align icons on a common baseline and reserve consistent label height even when one label wraps. Avoid hard-coded manual line breaks that harm translations. Keep full Dutch accessible labels and tooltips for truncated text. Do not rewrite domain terminology without approval; use sentence case and Dutch spelling only where consistent with existing translations. Add shared default, hover, active/selected, focus-visible, loading and disabled states; selected is only for genuine persistent tools or toggles, not one-shot actions. Use short 120–150ms transitions and respect prefers-reduced-motion. Destructive buttons can use red text/interaction emphasis and must preserve existing confirmation/permission behavior. Do not show disabled tools as active or bypass business rules.

## 5. GIS map controls and map presentation

Keep the existing basemap, geographic extent, map attribution and layer logic unless explicitly justified by the existing application. Preserve drawing, selection, editing, projection, layer ordering, query filters, hit testing, export, time slider, map events, and all map data. Never substitute static imagery or mock geographic data. Retain the established map SDK and widget lifecycle. Improve alignment and appearance of existing floating controls (zoom, layers, basemap, extent reset, legend, fullscreen, panel toggle where supported) using consistent 36–40px desktop controls and adequate touch targets when appropriate, subtle borders, small rounded corners and logical spacing. Avoid overlap with attribution, popups, map navigation, scale bar, time slider, or other widgets. Add visible names/tooltips and preserve keyboard access.

Review the screenshot's saturated pure-blue points and polygon outlines. If these are presentation defaults rather than operational/regulated symbols, propose a softer style with brand blue (#1F73D9), white contrasting marker outlines, roughly 8–12px individual markers depending on zoom and existing hit-testing, and 1.5–2px polygon outlines with 8–15% translucent fills. Preserve distinct selected, hovered, inactive and flight status meanings. Do not replace mandated colors, conceal safety-critical features, or rely on color alone. If clustering is supported and appropriate, use it only on suitable point layers at overview zooms, with visible counts and predictable expansion on zoom/click. Ensure individual features remain accessible, selected features are not obscured, and filters/time slider still behave correctly. Do not cluster operational layers if it changes meaning or visibility; make changes reversible/configurable. Evaluate performance and usability with realistic data volumes. Leave uncertain operational symbology unchanged and report why.

## 6. Contextual panels

Where the current architecture supports it, modernize existing collapsible side panels for flight details, observation/search results and filters. Reuse existing data and actions; do not invent fields, statuses, statistics or workflows. Keep a clear title, section headings, readable key/value layout, selected record identification, existing status labels, action grouping, close/collapse behavior and loading/empty/error states. Prefer non-blocking panels for tasks that benefit from viewing the map; keep modal dialogs for operations that genuinely require a modal or confirmation. Preserve focus management and map selection sync. If restructuring modals is risky or out of scope, restyle the existing components and document the follow-up rather than rewriting their behavior.

## 7. Accessibility, responsiveness, and engineering quality

Target WCAG 2.2 AA unless the project mandates a stricter or different applicable standard. Verify 4.5:1 contrast for normal text, 3:1 for relevant non-text UI and large text, clear focus, appropriate accessible names/roles/states and logical tab order. Check usable pointer targets (at least 24×24 CSS px subject to applicable exceptions; prefer larger targets), keyboard navigation, zoom/reflow, screen reader semantics, forced colors and reduced motion. Preserve map-specific accessibility mechanisms. Test desktop at 1920×1080, 1440×900, 1280×720, browser zoom at 200%, and the smallest supported viewport; no controls should disappear or become unreachable. Do not hide scrollbars if that obscures scrollable content. Keep existing localization, type safety, lint, asset paths, and build conventions. Avoid new dependencies unless demonstrably needed; don't install a new design system just for visual changes.

## 8. Implementation and verification

Implement in incremental steps: shared tokens + icon registry, navigation/ribbon, button interaction states, map controls, map symbology only if safe, then existing contextual panels. Reuse common components rather than duplicating per-tab styles. Keep changes limited to relevant files. Do not alter API contracts, backend schema, user authorization, business logic, workflow semantics, GIS data, or unrelated functionality. Do not remove existing tools or replace real actions with placeholders. If a proposed improvement conflicts with a project constraint, choose the safer compatible solution and explicitly report the deviation.

Run the project's formatter, lint, typecheck, relevant unit/integration tests and production build using the actual available commands. Add or update tests for tab switching, tool action bindings, disabled/selected states, shared filter behavior, keyboard access, ribbon overflow, map widget behavior, and any modified GIS rendering logic. Verify all tabs (including Timeslider) and compare screenshots before/after if a browser test environment is available. Check that no icon URL is broken, no console errors are introduced, and no map attribution or map tools are obscured. Do not claim a test or visual check was run unless it was actually performed.

Finish with a concise implementation report: affected files/components; summary of changes; icon mapping coverage; before/after screenshots if available; actual test/build outcomes; any blockers, assumptions, unchanged features or decisions requiring product/design approval. Provide any remaining manual verification steps. Deliver working, complete code in the repository, not pseudocode or omitted implementation sections.
