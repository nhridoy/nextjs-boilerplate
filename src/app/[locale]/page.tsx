import { ArrowRight } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { StarterShowcase } from "@/components/starter-showcase";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/i18n-config";
import { i18n } from "@/i18n/i18n-config";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const LANGUAGES = i18n.locales;

export async function generateStaticParams() {
  return LANGUAGES.map((locale) => ({ locale }));
}

export default async function Home({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale: requestedLocale } = await params;
  const locale: Locale = hasLocale(i18n.locales, requestedLocale)
    ? requestedLocale
    : i18n.defaultLocale;
  const t = await getTranslations({ locale, namespace: "home" });
  const tc = await getTranslations({ locale, namespace: "common" });

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -top-40 -left-32 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-32 -bottom-48 h-80 w-80 rounded-full bg-chart-2/20 blur-3xl" />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-4xl border border-border/70 bg-card/90 p-4 shadow-sm backdrop-blur-sm">
          <p className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            {t("badge")}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <LocaleSwitcher currentLocale={locale} label={tc("language")} />
            <ThemeToggle
              label={tc("theme")}
              labels={{
                light: tc("light"),
                dark: tc("dark"),
                system: tc("system"),
              }}
            />
          </div>
        </header>

        <section className="rounded-[2rem] border border-border/70 bg-background/95 p-6 shadow-sm backdrop-blur-sm sm:p-10">
          <h1 className="max-w-3xl font-heading text-4xl leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("description")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" className="gap-2">
              {t("primaryAction")}
              <ArrowRight className="size-4" />
            </Button>
            <Link
              href="/"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              {t("secondaryAction")}
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-3xl border border-border/70 bg-card/90 p-5 shadow-sm backdrop-blur-sm">
            <h2 className="font-heading text-xl">{t("featureI18nTitle")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t("featureI18nDescription")}
            </p>
          </article>
          <article className="rounded-3xl border border-border/70 bg-card/90 p-5 shadow-sm backdrop-blur-sm">
            <h2 className="font-heading text-xl">{t("featureThemeTitle")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t("featureThemeDescription")}
            </p>
          </article>
          <article className="rounded-3xl border border-border/70 bg-card/90 p-5 shadow-sm backdrop-blur-sm">
            <h2 className="font-heading text-xl">{t("featureUiTitle")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t("featureUiDescription")}
            </p>
          </article>
        </section>

        <StarterShowcase
          badge={t("showcaseBadge")}
          title={t("showcaseTitle")}
          description={t("showcaseDescription")}
          menuTriggerLabel={t("menuTrigger")}
          dialogTriggerLabel={t("dialogTrigger")}
          sheetTriggerLabel={t("sheetTrigger")}
        />
      </div>
    </main>
  );
}
