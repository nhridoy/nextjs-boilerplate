// lib/i18n-config.ts
export const i18n = {
  locales: ["en", "bn"] as const,
  defaultLocale: "en" as const,
};

export type Locale = (typeof i18n)["locales"][number];
