import type { Locale } from "@/lib/i18n";

const ENGLISH_HOSTS = new Set(["skidpower.com", "www.skidpower.com"]);

export function localeForHost(host: string | null | undefined): Locale {
  const hostname = (host ?? "")
    .split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "");

  return ENGLISH_HOSTS.has(hostname) ? "en" : "pt";
}

export function localeToHtmlLang(locale: Locale) {
  return locale === "pt" ? "pt-BR" : locale;
}
