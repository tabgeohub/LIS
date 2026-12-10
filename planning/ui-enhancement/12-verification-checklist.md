# 12 — Verification checklist

**Status:** pending  
**Depends on:** steps 01–09 at minimum (10–11 optional)

## Goal

Confirm the UI refresh **looks and feels like LIS-iOS**, stays **familiar** for web operators, and is **safe** to ship.

## Visual acceptance (iOS look & feel)

- [ ] First impression: “same LIS, looks like the mobile app”
- [ ] Primary blue is **`#1F73D9`** (not old `#0070BC` as default)
- [ ] Surfaces/neutrals match iOS family (`#F5F5F5` / `#EDEDED` language)
- [ ] Buttons match iOS primary/secondary language
- [ ] Inputs/focus tint match iOS-inspired field styling
- [ ] Popups/modals match iOS dialog family
- [ ] Motion is calm (~200–280ms), not bouncy/toy-like
- [ ] Header + ribbon use less wasted vertical space; map more prominent
- [ ] Active page tab and selected ribbon tool are obvious
- [ ] Left panel chrome matches the themed shell
- [ ] No purple-glow / random AI-UI tropes; no heavy glass on dense forms

## Familiarity acceptance (critical)

- [ ] Tab order unchanged: Voorbereiding → Nabewerking → Tools → Timeslider
- [ ] Ribbon tools still in same groups with same Dutch labels
- [ ] Clicking a known tool opens the same workflow as before
- [ ] No features moved behind new menus users must discover
- [ ] Search and user controls still top-right
- [ ] Website was **not** converted to iOS drawer/bottom-sheet IA

## Cross-product sanity

- [ ] Side-by-side with iOS (simulator or screenshots): colors/buttons/popups feel related
- [ ] Before/after screenshots updated under `screenshots/after/` when ready
- [ ] Compare against `screenshots/before/` baselines

## Functional smoke tests

- [ ] Logged-out state: login CTA works → Keycloak → return to app
- [ ] Logged-in state: pages switch correctly
- [ ] Voorbereiding: open at least 3 tools (e.g. create plan, reuse plan, view plan)
- [ ] Nabewerking: open at least 1 tool
- [ ] Tools page: open at least 1 tool
- [ ] Timeslider still loads/filters as before
- [ ] Map zoom/pan/collapse still work
- [ ] Modal open/confirm/cancel still work
- [ ] Logout still works
- [ ] Admin dashboard still loads if step 10 was done
- [ ] Keycloak looks themed if step 11 was done

## Technical checks

- [ ] No TypeScript/build errors from UI changes
- [ ] No widespread visual regressions on operator laptop widths
- [ ] Focus states visible for keyboard users on shell controls
- [ ] Shared tokens used; avoid leftover hard-coded `#0070BC` on touched primary UI
- [ ] Desktop density kept (not full iPad 52px controls everywhere)

## Sign-off

| Role | Name | Date | Notes |
|------|------|------|-------|
| Implementer | | | |
| Reviewer / product | | | |

## Follow-ups after sign-off

- Capture after screenshots matching `screenshots/before/` filenames
- Schedule Keycloak theme (step 11) if not done
- Deepen per-wizard polish only where shared components weren’t enough
