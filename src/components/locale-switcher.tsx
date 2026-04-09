"use client";

import type { Locale } from "@/i18n/i18n-config";
import { i18n } from "@/i18n/i18n-config";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const localeLabelMap: Record<Locale, string> = {
  en: "English",
  bn: "বাংলা",
};

type LocaleSwitcherProps = {
  currentLocale: Locale;
  label: string;
};

export function LocaleSwitcher({
  currentLocale,
  label,
}: Readonly<LocaleSwitcherProps>) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="flex items-center gap-2">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="flex items-center gap-1 rounded-4xl border border-border bg-card p-1">
        {i18n.locales.map((locale) => (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            className={cn(
              "rounded-3xl px-3 py-1 text-xs font-semibold transition-colors",
              locale === currentLocale
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {localeLabelMap[locale]}
          </Link>
        ))}
      </div>
    </nav>
  );
}
