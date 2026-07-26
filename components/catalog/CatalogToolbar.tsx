"use client";

import { Download, Printer } from "lucide-react";
import type { Locale } from "@/lib/i18n";

const labels = {
  pt: { preview: "Preview A4", download: "Baixar PDF", print: "Imprimir" },
  en: { preview: "A4 Preview", download: "Download PDF", print: "Print" },
  es: { preview: "Vista A4", download: "Descargar PDF", print: "Imprimir" },
} as const;

export default function CatalogToolbar({
  locale,
  pdfHref,
  localeBasePath = "/catalog/fittings",
}: {
  locale: Locale;
  pdfHref: string;
  localeBasePath?: string;
}) {
  const copy = labels[locale];
  return (
    <nav className="catalog-toolbar" aria-label={copy.preview}>
      <strong>{copy.preview}</strong>
      <span className="catalog-toolbar-languages" aria-label="Language">
        {(["pt", "en", "es"] as Locale[]).map((item) => (
          <a key={item} href={`${localeBasePath}?lang=${item}`} aria-current={item === locale ? "page" : undefined}>{item.toUpperCase()}</a>
        ))}
      </span>
      <a href={pdfHref} download><Download aria-hidden />{copy.download}</a>
      <button type="button" onClick={() => window.print()}><Printer aria-hidden />{copy.print}</button>
    </nav>
  );
}
