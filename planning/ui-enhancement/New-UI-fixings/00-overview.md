# 00 — New UI Fixings overview

## Goal

Fix the first themed UI so it feels **lighter, clearer, and closer to iOS** — without undoing the familiar web layout.

**Target first impression:** less gray blanket, more air, stronger LIS Mobile blue language — still the same ribbon workflows.

## Problems found (from before/after review)

| Issue | Symptom |
|-------|---------|
| Gray overload | Header, ribbon groups, panels, bottom bar all feel the same gray |
| Cramped spacing | Ribbon labels, panel action buttons, section gaps feel squeezed |
| Weak iOS signal | Outline-only / thin chrome; not enough filled primary & soft selected fills |
| Flat hierarchy | Content and chrome don’t separate (white vs rail) |

## Status

| Fix | Name | Status |
|-----|------|--------|
| 01 | Surface hierarchy (white vs gray) | complete |
| 02 | Spacing breathing room | complete |
| 03 | iOS visual strength | complete |
| 04 | Panel + ribbon polish | complete |
| 05 | Verification | complete |

## Suggested order

```
01 surfaces
 → 02 spacing
 → 03 stronger iOS controls/selection
 → 04 panel/ribbon spot fixes from screenshots
 → 05 verify
```

## Do not

- Revert to old `#0070BC` as default primary
- Replace ribbon with iOS drawer IA
- Paint every surface `surface` / `surface-sunken`
- Crush padding again after restoring it

## Decisions for this fix pass

| Decision | Choice |
|----------|--------|
| Content areas | Prefer **white** |
| Chrome rails only | `surface` `#F5F5F5` / `surface-sunken` `#EDEDED` |
| Selected tools/rows | Primary border + `primary-muted` soft fill (iOS card pattern) |
| Primary CTAs | Filled `#1F73D9` where action is primary |
| Spacing | Compact shell, but restore lis-row / lis-section padding where cramped |
