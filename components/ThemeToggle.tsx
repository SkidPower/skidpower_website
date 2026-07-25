"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import type { Locale } from "@/lib/i18n";

const labels: Record<Locale, { dark: string; light: string }> = {
  pt: { dark: "Ativar tema escuro", light: "Ativar tema claro" },
  en: { dark: "Use dark theme", light: "Use light theme" },
  es: { dark: "Activar tema oscuro", light: "Activar tema claro" },
};

export default function ThemeToggle({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? labels[locale].light : labels[locale].dark;
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`theme-toggle grid shrink-0 place-items-center rounded-full border border-line bg-surface-card text-ink transition-colors duration-200 hover:border-gold hover:text-gold-deep ${
        compact ? "h-8 w-8" : "h-9 w-9"
      }`}
    >
      <Icon className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} strokeWidth={1.8} />
    </button>
  );
}
