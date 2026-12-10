# Web ↔ iOS design token map

Source: LIS-iOS `Shared/Theme/*`  
Consumers: `tailwind.config.js`, `src/index.css`

| Web token | Value | iOS |
|-----------|-------|-----|
| `primary` | `#1F73D9` | `LISClassicColors.primaryBlue` |
| `primary-hover` | `#1A62B9` | derived (darker primary) |
| `primary-muted` | `#E8F1FB` | derived (light primary wash) |
| `primary-dark` / `darkBlue` | `#0D2E73` | `LISClassicColors.darkBlue` |
| `primary-classic` | `#0070BC` | legacy desktop blue — opt-in only |
| `highlight` | `#00D9F2` | `LISClassicColors.cyanHighlight` |
| `surface` | `#F5F5F5` | `LISClassicColors.panelBackground` |
| `surface-sunken` | `#EDEDED` | `LISClassicColors.railBackground` |
| `field-disabled` | `#E0E0E0` | `LISClassicColors.disabledField` |
| `danger` | `#D92626` | `LISClassicColors.statusRed` |
| `warning` | `#FFA600` | `LISClassicColors.defaultOrange` |
| `overlay` | black @ 35% | `LISClassicColors.modalOverlay` |
| `text` / `text-muted` / `text-disabled` | `#1C1C1E` / `#6B7280` / `#9CA3AF` | system label hierarchy |
| `border` / `border-strong` | `#D4D4D4` / `#A3A3A3` | adapted separators |
| `duration-theme` | `280ms` | `LISTheme.animationDuration` |
| `ease-theme` | `cubic-bezier(0.4, 0, 0.2, 1)` | calm iOS-like easing (no spring) |
| `helpers/motion/lisMotion` | Framer presets @ 0.28s | shared fade/slide, no scale bounce |
| `rounded-control` | `8px` | chrome controls (~6–10) |
| `rounded-panel` | `12px` | adapted from `LISCornerRadius.panel` (22) |
| `rounded-card` | `10px` | adapted from `LISCornerRadius.card` (18) |
| `ribbon-*` / `lis-*` spacing | 4–16px | adapted from `LISSpacing` for desktop density |

**Rule:** default primary is `#1F73D9`. Do not use `primary-classic` / `#0070BC` unless a classic-desktop exception is required.

## Shared control classes (`src/index.css`)

| Class | Role | iOS analogue |
|-------|------|--------------|
| `.inputClass` | Text / select / textarea field | `LISInputStyles` |
| `.labelClass` | Caption label | `LISLabeledInput` caption |
| `.checkboxClass` | Checkbox accent | primary tint |
| `.primary-button` | Filled primary CTA | `ActionButton.primary` |
| `.secondary-button` / `.gray-button` | Outline / soft secondary | `ActionButton.secondary` |
| `.danger-button` | Destructive confirm | status red actions |

Desktop density: control height ~32–35px (not iPad 52px).
