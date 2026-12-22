---
name: Verba
colors:
  # Base Palette (neutral grey, no brand direction)
  surface: "#ffffff"
  surface-dim: "#faf8f3"
  surface-bright: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f1ede4"
  surface-container: "#e8e2d6"
  surface-container-high: "#d3cbbb"
  surface-container-highest: "#8f877b"
  on-surface: "#231f1c"
  on-surface-variant: "#5a534c"
  outline: "#8f877b"
  outline-variant: "#e4ddd0"
  surface-tint: "#231f1c"

  # Semantic Tokens (graphite + light grey accent, replace per template)
  primary: "#231f1c"
  accent: "#f6c445"
  on-primary: "#ffffff"
  primary-container: "#fbe7a8"
  on-primary-container: "#231f1c"
  secondary: "#231f1c"
  on-secondary: "#ffffff"
  secondary-container: "#fbe7a8"
  on-secondary-container: "#231f1c"
  tertiary: "#f6c445"
  on-tertiary: "#231f1c"
  tertiary-container: "#fdf3d2"
  on-tertiary-container: "#231f1c"
  error: "#ef4444"
  on-error: "#ffffff"
  error-container: "#fee2e2"
  on-error-container: "#7f1d1d"
  success: "#15803d"
  on-success: "#ffffff"
  success-container: "#dcfce7"
  on-success-container: "#14532d"
  warning: "#b45309"
  on-warning: "#ffffff"
  warning-container: "#fef3c7"
  on-warning-container: "#78350f"
  info: "#2563eb"
  on-info: "#ffffff"
  info-container: "#dbeafe"
  on-info-container: "#1e3a8a"
  background: "#ffffff"
  on-background: "#231f1c"
  
  # Brand Compatibility Tokens (neutral placeholders, replace per template)
  brand-primary: "#231f1c"
  brand-accent: "#f6c445"
  brand-dark: "#1a1714"
  brand-light: "#faf8f3"
  brand-cream: "#ffffff"

typography:
  display:
    fontFamily: '"Red Hat Display Variable", sans-serif'
    fontSize: 48px
    fontWeight: "400"
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline:
    fontFamily: '"Red Hat Display Variable", sans-serif'
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 1.2
  title:
    fontFamily: '"Red Hat Display Variable", sans-serif'
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 1.4
  body:
    fontFamily: '"Red Hat Display Variable", sans-serif'
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.5
  label:
    fontFamily: '"Red Hat Display Variable", sans-serif'
    fontSize: 14px
    fontWeight: "600"
    lineHeight: 1

rounded:
  sm: 0.375rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1.25rem
  xl: 2rem
  full: 9999px

spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  container-px: "clamp(1.25rem, 0.5rem + 4.5vw, 6rem)"
  frame-px: "clamp(0.5rem, 0.25rem + 0.8vw, 1rem)"
  container-max: "110rem"
  frame-max: "90rem"
  section-py: "5rem"

elevation:
  soft: "0 1px 2px rgb(21 24 28 / 0.05), 0 8px 24px -14px rgb(21 24 28 / 0.22)"
  strong: "0 2px 4px rgb(21 24 28 / 0.06), 0 24px 48px -20px rgb(21 24 28 / 0.3)"

ui:
  text-on-light: "#231f1c"
  text-on-light-subtle: "rgba(35, 31, 28, 0.74)"
  type-lead-tracking: "normal"
  type-lead-leading: "1.6"
  type-body-leading: "1.6"
  type-heading-tracking: "-0.02em"
  button-radius: "9999px"
  button-hover-effect: "lift"
  bg-base: "var(--color-surface-container-low)"
  bg-page: "var(--color-brand-light)"
  bg-surface: "var(--color-surface)"
  bg-accent: "var(--color-brand-primary)"

fonts:
  sans: '"Red Hat Display Variable", sans-serif'
  heading: '"Red Hat Display Variable", sans-serif'

animations:
  scroll: "scroll 30s linear infinite"
---

# Verba Design System

Modern, clean, and professional design system.

## 🚫 Banned UI Patterns
- **Pulsing Accent Dots**: Never use `animate-pulse` on small decorative dots or notification markers. They are considered distracting and unprofessional ("nei nawidze czegos takiego").
