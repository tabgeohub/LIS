# LIS viewer improvement plan

Start with the two ways a user can lose the map. Then reclaim space for it, improve the workflows around it and verify the result against the same data on both branches.

This is an implementation backlog. All checkboxes are open. The measurements below are from the review of `new-style-tst` at `6f27e01`, compared with local `tst-main` at `4348009`. Recheck the branch tips before starting. Sizes and Dutch labels in the plan are proposed defaults.

## Delivery order

| Priority | Work package | Completion criterion |
| --- | --- | --- |
| P0 | [01 · Session and basemap recovery](01-session-and-basemap.md) | A valid session loads the selected basemap. A failed request gives the user a way back. |
| P0 | [02 · Map and table sizing](02-map-and-table.md) | Expanding or dragging the table keeps the map visible and usable. |
| P1 | [03 · Ribbon, map controls and side panels](03-workspace.md) | Common actions fit the desktop workspace, and every other action is reachable. |
| P2 | [04 · Workflow consistency](04-workflows.md) | Editing, review, administration and dialogs share predictable controls and feedback. |
| P3 | [05 · Accessibility and release checks](05-verification.md) | Results are recorded for authenticated workflows, failure recovery, resizing and keyboard use. |

Use [05](05-verification.md) to capture the starting state before editing. Deliver each numbered package in a reviewable change. The two P0 packages can proceed independently once the baseline is agreed. Retest both after changing the workspace layout.

## Evidence to preserve

| Observation in Chrome at 1440 × 900 | Interpretation |
| --- | --- |
| Signed out, token and proxy requests returned 401. World Topo failed while hillshade loaded. The view was ready at 1440 × 747. | A valid canvas and a loaded basemap object can coexist with a failed base layer. A signed-out 401 is expected for protected resources. |
| With the bottom table closed, compact, expanded and closed again, map heights were 747, 252, 0 and 747 px. | A layout calculation can suspend the view. Closing the table recovered it in this check. |
| Voorbereiding needed 1729 px inside 1396 px. The other three ribbons fit at this width. | Fix the preparation commands first. Check each workspace independently. |

These layout checks used local UI state in a signed-out browser. The intermittent signed-in gray map still needs a trace. The screenshot with visible map controls and a large gray area is a better match for a layer or rendering failure than for a zero-height map. Keep both investigations open until the signed-in scenario is tested.

## Before changing code

- [ ] Record the branch tips and local changes with `git status --short --branch` and `git log --left-right --oneline HEAD...tst-main`. Preserve unrelated work.
- [ ] Compare the same user role, region, basemap and flight plan on both branches. Capture the first failed request and view state using [01](01-session-and-basemap.md). Record anything that cannot be reproduced.
- [ ] Review the three changes on the main side of the original comparison, especially backend session coordination in `4348009`. Bring current `tst-main` into the UI branch through the team's normal integration process in a separate change. Retest before adding recovery logic. Offline package downloads and the viewer's live vector tiles use different paths.
- [ ] Keep the text tabs, blue selection, custom icons, collapsible ribbon, login card, red destructive actions and existing point status distinctions. Preserve permissions, tool IDs, submitted data and deep links.
- [ ] Avoid bundling an ArcGIS upgrade, new UI framework, new identity flow or changes to flight business rules with visual work.

## Decision before merge

Block release if an authenticated user can still land on an unexplained blank map, if the table can hide the map unexpectedly, or if any existing command becomes unreachable. Record remaining cosmetic issues separately with the affected screen and reproduction steps.
