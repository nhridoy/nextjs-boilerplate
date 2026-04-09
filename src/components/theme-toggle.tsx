"use client";

import { LaptopMinimal, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const THEMES = [
  { value: "light", labelKey: "light", icon: Sun },
  { value: "dark", labelKey: "dark", icon: Moon },
  { value: "system", labelKey: "system", icon: LaptopMinimal },
] as const;

type ThemeToggleProps = {
  label: string;
  labels: Record<(typeof THEMES)[number]["labelKey"], string>;
};

export function ThemeToggle({ label, labels }: Readonly<ThemeToggleProps>) {
  const { setTheme, resolvedTheme, theme } = useTheme();
  const selectedTheme = theme === "system" ? "system" : resolvedTheme;

  return (
    <div className="flex items-center gap-2">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="flex items-center gap-1 rounded-4xl border border-border bg-card p-1">
        {THEMES.map(({ value, labelKey, icon: Icon }) => {
          const isActive = selectedTheme === value;

          return (
            <Button
              key={value}
              size="sm"
              variant="ghost"
              className={cn(
                "gap-1.5 rounded-3xl px-2.5",
                isActive &&
                  "bg-primary text-primary-foreground hover:bg-primary/90",
              )}
              onClick={() => setTheme(value)}
            >
              <Icon className="size-3.5" />
              <span className="hidden sm:inline">{labels[labelKey]}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
