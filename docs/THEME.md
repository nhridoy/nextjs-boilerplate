# Theme Guide

This project uses `next-themes` with class-based dark mode.

## Core Files

- `src/components/providers/theme-provider.tsx`
- `src/components/theme-toggle.tsx`
- `src/app/globals.css`

## Theme Modes

- `light`
- `dark`
- `system`

The active theme is applied through the `class` attribute on the document and consumed by Tailwind utilities.

## Token System

Design tokens are defined in `src/app/globals.css` using CSS variables and mapped through Tailwind v4 `@theme inline`.

Examples:

- `--color-background`
- `--color-foreground`
- `--color-primary`
- `--color-border`

Both `:root` and `.dark` blocks are maintained for full light/dark parity.

## Customize Colors

1. Update token values in `:root` and `.dark` inside `src/app/globals.css`.
2. Keep semantic names (`primary`, `secondary`, `muted`) instead of hard-coded brand names.
3. Validate contrast after changes.

## Add Theme-Aware Components

Use semantic token classes in components:

- `bg-background`
- `text-foreground`
- `bg-card`
- `border-border`

Avoid hardcoded colors in reusable components unless there is a clear exception.

## Validation

Run:

```bash
pnpm typecheck
pnpm lint
```

Then verify manually:

- Toggle `light`/`dark`/`system`
- Check contrast and focus states
- Confirm no hydration mismatch warnings
