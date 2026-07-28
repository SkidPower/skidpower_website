"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { localeForLanguages } from "@/lib/domain-locale";
import { dictionary, type Locale } from "@/lib/i18n";

const STORAGE_KEY = "skidpower-locale";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  homeDictionary: (typeof dictionary)[Locale];
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  children,
  initialLocale,
}: {
  children: React.ReactNode;
  initialLocale: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "pt" || stored === "en" || stored === "es") {
      setLocaleState(stored);
      return;
    }

    const browserLocale = localeForLanguages(
      window.navigator.languages?.length
        ? window.navigator.languages
        : [window.navigator.language],
    );
    if (browserLocale) setLocaleState(browserLocale);
  }, []);

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale);
    window.localStorage.setItem(STORAGE_KEY, nextLocale);
  };

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : locale;
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  const value = useMemo(
    () => ({ locale, setLocale, homeDictionary: dictionary[locale] }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}
