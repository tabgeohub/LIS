# Findings — LIS-iOS UI alignment (for web enhancement)

Checked: `C:\Users\abeda\OneDrive\Documents\TabGeoHub-GitHub\LIS-iOS`  
Date: 2026-03-09

## Summary

iOS is a **modern, map-first field app** (SwiftUI), not a ribbon desktop clone. It has a real theme layer under `Shared/Theme/`.

**Locked product decision (2026-03-09):** iOS is the **source of truth for website look and feel** (colors, typography hierarchy, buttons, inputs, popups, motion). The website **keeps desktop ribbon IA** so operators are not forced into an iPad layout.

## iOS visual language

| Area | iOS reality |
|------|-------------|
| Stack | SwiftUI + ArcGIS; Light mode locked |
| Primary accent (most UI) | `#1F73D9` (`LISClassicColors.primaryBlue`) |
| Classic desktop blue | `#0070BC` (finish dialogs only; comment says “classic LIS desktop”) |
| Surfaces | `#F5F5F5` panel, `#EDEDED` rail, `#E0E0E0` disabled |
| Status | orange pending, green done, red alert; cyan `#00D9F2` active highlight |
| Type | SF / system only |
| Spacing | outer 20, section 16, card 14, row 12; button height 52 |
| Radius | panel 22 / card 18 / button 16 (docs); many chrome controls use 6–10 in practice |
| Shell | Top status bar + left drawer + map + bottom points sheet — **no ribbon** |
| Login | In-app SwiftUI with `LISLogo`, Dutch copy — not Keycloak UI |

## Important theme files

- `LIS Mobile/LIS Mobile/Shared/Theme/LISClassicColors.swift`
- `LIS Mobile/LIS Mobile/Shared/Theme/LISSpacing.swift`
- `LIS Mobile/LIS Mobile/Shared/Theme/LISCornerRadius.swift`
- `LIS Mobile/LIS Mobile/Shared/Theme/LISLayoutConstants.swift`
- `LIS Mobile/LIS Mobile/Shared/Theme/LISGlassStyles.swift`
- `LIS Mobile/LIS Mobile/Shared/Theme/LISTheme.swift`
- Design doc: `LIS Mobile/ios-documnetation/markdowns/lis-ios-liquid-glass-design-direction.md`

## What web should match

1. **Blue family + calm light neutrals** (same product family feel)
2. **Clear selected / primary / secondary / disabled** states
3. **Map-first priority** (reclaim ribbon height)
4. **Status color meanings** where web already shows plan/point status
5. **LIS logo** on login/branded surfaces when possible (Keycloak / not-logged-in)

## What web should NOT copy 1:1

1. **No ribbon → drawer redesign** — violates “familiar for 10-year users”
2. **Liquid Glass / large iPad radii everywhere** — too mobile; use smaller desktop radii
3. **52px touch buttons** as default — too tall for dense desktop forms
4. **Forced dark Keycloak look** — iOS login is light; consider aligning Keycloak toward light + logo later
5. **Dropping dense tool groups** — web operators need many tools visible

## Locked decisions (2026-03-09)

| Decision | Choice |
|----------|--------|
| Look & feel source of truth | **LIS-iOS theme** |
| Web primary blue | **`#1F73D9`** (iOS `primaryBlue`) |
| `#0070BC` | Legacy/classic only if explicitly needed — **not** default primary |
| Layout / IA | Keep web ribbon + tabs; do **not** copy iOS drawer shell |
| Density | Adapt iOS metrics for desktop (no blind 52px buttons) |
| Theme mode | Light-first (iOS is Light-locked) |

## Impact on plan steps

- **01 Design tokens:** port iOS `Shared/Theme` → Tailwind/CSS tokens
- **02–04 Shell:** apply iOS colors/selection/motion; keep ribbon
- **05 Left panel:** iOS drawer-like chrome; web wizard content
- **06–07:** match iOS buttons/inputs/popups
- **08–09:** iOS map chips + ~280ms calm motion
- **10:** same tokens on dashboard
- **11 Keycloak:** light + logo + `#1F73D9`, closer to iOS `LoginView`
- **12:** verify “looks like iOS” + “still familiar web”
