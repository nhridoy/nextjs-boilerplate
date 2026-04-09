# Smart Fuel Frontend Starter

A Next.js 16 starter template with:

- Multi-language routing via `next-intl` (English and Bangla)
- Light, dark, and system theme support via `next-themes`
- Base UI powered reusable components and React Hook Form wrappers
- TypeScript strict mode and Biome lint/format workflow

## Quick Start

1. Install dependencies:

```bash
pnpm install
```

2. Optional but recommended: install local git hooks:

```bash
sh scripts/setup-hooks.sh
```

3. Run development server:

```bash
pnpm dev
```

4. Open:

- `http://localhost:3000/en`
- `http://localhost:3000/bn`

## Scripts

- `pnpm dev`: start development server
- `pnpm dev-https`: start HTTPS development server
- `pnpm build`: build production app
- `pnpm start`: start production server
- `pnpm typecheck`: run TypeScript checks
- `pnpm lint`: run Biome checks
- `pnpm format`: format files with Biome
- `pnpm lint-format`: auto-fix lint/format issues with Biome

## Project Structure

```text
messages/                 Locale message catalogs (en.json, bn.json)
src/app/[locale]/         Locale-scoped app routes and layout
src/components/ui/        Base UI primitives
src/components/form/      React Hook Form wrappers
src/components/providers/ App providers (ThemeProvider)
src/i18n/                 i18n config, routing, navigation, request config
```

## Documentation

- `docs/LOCALE-SETUP.md`: add/manage locales and translations
- `docs/THEME.md`: theme architecture and token customization
- `docs/COMPONENTS.md`: UI and form component usage
- `docs/DEVELOPMENT.md`: workflow, hooks, quality checks, troubleshooting

## Starter Notes

- Locale source of truth is `src/i18n/i18n-config.ts`.
- Message key shape is typed from `messages/en.json`.
- New locales must keep key parity with `en.json`.
- Theme tokens are defined in `src/app/globals.css`.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- next-intl
- next-themes
- Base UI + custom primitives
- React Hook Form + Zod
- Tailwind CSS v4
- Biome
