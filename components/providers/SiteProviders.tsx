"use client";

import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { QuoteProvider } from "@/components/providers/QuoteProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import type { Locale } from "@/lib/i18n";

export default function SiteProviders({
  children,
  initialLocale,
}: {
  children: React.ReactNode;
  initialLocale: Locale;
}) {
  return (
    <ThemeProvider>
      <LocaleProvider initialLocale={initialLocale}>
        <QuoteProvider>{children}</QuoteProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
