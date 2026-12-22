/** @type {import('tailwindcss').Config} */
/**
 * LIS web design tokens — mapped from LIS-iOS Shared/Theme.
 *
 * | Web token              | Value              | iOS source                         |
 * |------------------------|--------------------|------------------------------------|
 * | primary                | #1F73D9            | LISClassicColors.primaryBlue       |
 * | primary-dark / darkBlue| #0D2E73            | LISClassicColors.darkBlue          |
 * | highlight              | #00D9F2            | LISClassicColors.cyanHighlight     |
 * | surface                | #F5F5F5            | LISClassicColors.panelBackground   |
 * | surface-sunken         | #EDEDED            | LISClassicColors.railBackground    |
 * | field-disabled         | #E0E0E0            | LISClassicColors.disabledField     |
 * | danger                 | #D92626            | LISClassicColors.statusRed         |
 * | warning                | #FFA600            | LISClassicColors.defaultOrange     |
 * | overlay                | rgb(0 0 0 / 0.35)  | LISClassicColors.modalOverlay      |
 * | duration-theme         | 280ms              | LISTheme.animationDuration         |
 * | rounded-control        | 8px                | chrome controls (~6–10)            |
 * | rounded-panel          | 12px               | adapted from panel 22 (desktop)    |
 * | primary-classic        | #0070BC            | legacy desktop blue (opt-in only)  |
 *
 * Density: spacing/radius are desktop-compact; do not paste iPad 52px / 22px.
 */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontSize: {
        xs: ["0.875rem", "1.25rem"],
        sm: ["1rem", "1.375rem"],
      },
      colors: {
        primary: {
          DEFAULT: "#1F73D9",
          hover: "#1A62B9",
          muted: "#E8F1FB",
          dark: "#0D2E73",
          classic: "#0070BC",
        },
        darkBlue: "#0D2E73",
        highlight: "#00D9F2",
        surface: {
          DEFAULT: "#F5F5F5",
          sunken: "#EDEDED",
        },
        "field-disabled": "#E0E0E0",
        danger: "#D92626",
        warning: "#FFA600",
        overlay: "rgb(0 0 0 / 0.35)",
        text: {
          DEFAULT: "#1C1C1E",
          muted: "#6B7280",
          disabled: "#9CA3AF",
        },
        border: {
          DEFAULT: "#D4D4D4",
          strong: "#A3A3A3",
        },
        /**
         * Shell tokens for the map ribbon, navigation, and side panels.
         * Global iOS tokens above stay in place so the dashboard is not restyled.
         * selected-text is #1A62B9: #1F73D9 on #EFF6FF is 4.28:1 and fails body text.
         * The selected border stays primary blue: #93C5FD on white is 1.80:1.
         * danger text stays #B91C1C so red labels pass on the ribbon hover fill.
         */
        shell: {
          text: "#1E293B",
          label: "#334155",
          caption: "#64748B",
          disabled: "#94A3B8",
          surface: "#FFFFFF",
          ribbon: "#F8FAFC",
          border: "#E2E8F0",
          hover: "#EAF2FA",
          "control-hover": "#F1F5F9",
          selected: "#EFF6FF",
          "selected-text": "#1A62B9",
          danger: "#B91C1C",
          "danger-border": "#DC2626",
        },
      },
      borderRadius: {
        control: "8px",
        panel: "12px",
        card: "10px",
      },
      spacing: {
        // Compact ribbon/header scale (inspired by LISSpacing, denser for desktop)
        "ribbon-xs": "4px",
        "ribbon-sm": "6px",
        ribbon: "8px",
        "ribbon-md": "10px",
        "ribbon-lg": "12px",
        // Adapted iOS spacing steps
        "lis-row": "8px",
        "lis-card": "10px",
        "lis-section": "12px",
        "lis-outer": "16px",
      },
      transitionDuration: {
        theme: "280ms",
      },
      transitionTimingFunction: {
        theme: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Oxygen",
          "Ubuntu",
          "Cantarell",
          '"Fira Sans"',
          '"Droid Sans"',
          '"Helvetica Neue"',
          "sans-serif",
        ],
      },
      boxShadow: {
        jubilation: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
      },
    },
  },
  plugins: [],
  corePlugins: {
    animation: true,
  },
};
