# Development Guide

## Requirements

- Node.js LTS
- pnpm (project is pinned via `packageManager`)

## Setup

```bash
pnpm install
sh scripts/setup-hooks.sh
pnpm dev
```

## Quality Commands

- `pnpm typecheck`: TypeScript checks
- `pnpm lint`: Biome checks
- `pnpm format`: format all files
- `pnpm lint-format`: auto-fix lint and formatting issues
- `pnpm build`: production build check

## Git Hooks

Hook setup script copies local hooks:

- `scripts/hooks/pre-commit`
- `scripts/hooks/pre-push`

Current behavior:

- pre-commit runs `pnpm lint-format` and `pnpm typecheck`
- pre-push runs `pnpm build`

## i18n Workflow

When adding UI text:

1. Add key to `messages/en.json`
2. Mirror same key in `messages/bn.json`
3. Use `getTranslations` (server) or `useTranslations` (client)
4. Verify both `/en` and `/bn`

## Common Troubleshooting

### Build works but lint fails

This project can contain pre-existing lint issues in untouched files. For implementation slices, validate edited files directly while gradually cleaning baseline violations.

### Locale not loading

Check these files in order:

1. `src/i18n/i18n-config.ts`
2. `src/i18n/routing.ts`
3. `src/i18n/request.ts`
4. `messages/<locale>.json`

### Theme toggle mismatch

Ensure `ThemeProvider` wraps app content and `suppressHydrationWarning` is set on `<html>` in locale layout.
