"use client";

import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { QuoteProvider } from "@/components/providers/QuoteProvider";

export default function SiteProviders({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <QuoteProvider>{children}</QuoteProvider>
    </LocaleProvider>
  );
}
