import type { Locale } from "@/lib/i18n";

const ENGLISH_HOSTS = new Set(["skidpower.com", "www.skidpower.com"]);

function supportedLocale(language: string): Locale | undefined {
  const base = language.trim().toLowerCase().split("-")[0];
  if (base === "pt" || base === "en" || base === "es") return base;
  return undefined;
}

export function localeForLanguages(
  languages: readonly string[] | null | undefined,
): Locale | undefined {
  for (const language of languages ?? []) {
    const locale = supportedLocale(language);
    if (locale) return locale;
  }
  return undefined;
}

export function localeForAcceptLanguage(
  acceptLanguage: string | null | undefined,
): Locale | undefined {
  if (!acceptLanguage) return undefined;

  const orderedLanguages = acceptLanguage
    .split(",")
    .map((entry, index) => {
      const [language, ...parameters] = entry.trim().split(";");
      const qualityParameter = parameters.find((parameter) =>
        parameter.trim().toLowerCase().startsWith("q="),
      );
      const quality = qualityParameter
        ? Number.parseFloat(qualityParameter.trim().slice(2))
        : 1;
      return {
        language,
        quality: Number.isFinite(quality) ? quality : 0,
        index,
      };
    })
    .filter((entry) => entry.language && entry.quality > 0)
    .sort((left, right) => right.quality - left.quality || left.index - right.index)
    .map((entry) => entry.language);

  return localeForLanguages(orderedLanguages);
}

export function localeForHost(host: string | null | undefined): Locale {
  const hostname = (host ?? "")
    .split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "");

  return ENGLISH_HOSTS.has(hostname) ? "en" : "pt";
}

export function localeForRequest(
  host: string | null | undefined,
  acceptLanguage: string | null | undefined,
): Locale {
  return localeForAcceptLanguage(acceptLanguage) ?? localeForHost(host);
}

export function localeToHtmlLang(locale: Locale) {
  return locale === "pt" ? "pt-BR" : locale;
}
