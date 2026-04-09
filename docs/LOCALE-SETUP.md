# Locale Setup

This project uses `next-intl` with locale routing under `src/app/[locale]`.

## Current Locales

- `en` (default)
- `bn`

Locale source of truth is `src/i18n/i18n-config.ts`.

## Add a New Locale

1. Update `src/i18n/i18n-config.ts`:

```ts
export const i18n = {
  locales: ["en", "bn", "fr"] as const,
  defaultLocale: "en" as const,
};
```

2. Create a message file in `messages/`:

- `messages/fr.json`

3. Copy keys from `messages/en.json` and translate values.

4. Update locale labels in `src/components/locale-switcher.tsx`:

```ts
const localeLabelMap: Record<Locale, string> = {
  en: "English",
  bn: "বাংলা",
  fr: "Francais",
};
```

5. Run checks:

```bash
pnpm typecheck
pnpm build
```

## Bangla Support Notes

Bangla is enabled as a first-class locale.

- Route example: `/bn`
- Messages file: `messages/bn.json`
- Switcher label: `বাংলা`

## Message Conventions

- Keep the same key structure across all locale files.
- Add new keys to `en.json` first, then mirror to other locales.
- Prefer stable namespaces such as `common`, `home`, `form`.

## How Locale Resolution Works

- `src/i18n/routing.ts` defines allowed locales and default locale.
- `src/proxy.ts` applies locale-aware middleware.
- `src/i18n/request.ts` loads `messages/${locale}.json` dynamically.
- `src/app/[locale]/layout.tsx` sets request locale for rendering.
