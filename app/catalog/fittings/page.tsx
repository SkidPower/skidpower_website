import type { Metadata } from "next";
import CatalogToolbar from "@/components/catalog/CatalogToolbar";
import FittingsPrintCatalog from "@/components/catalog/FittingsPrintCatalog";
import type { Locale } from "@/lib/i18n";
import styles from "./catalog.module.css";

export const metadata: Metadata = {
  title: "Catálogo de Conexões Dupla Anilha | Skid Power",
  robots: { index: false, follow: false },
};

const isLocale = (value: string | undefined): value is Locale => value === "pt" || value === "en" || value === "es";
const catalogFiles: Record<Locale, string> = {
  pt: "Skid Power Dupla Anilha.pdf",
  en: "Skid Power Double Ferrule.pdf",
  es: "Skid Power Doble Ferula.pdf",
};

export default async function FittingsCatalogPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const params = await searchParams;
  const locale: Locale = isLocale(params.lang) ? params.lang : "pt";
  const pdfHref = `/assets/catalogs/${catalogFiles[locale]}`;

  return (
    <main className={styles.catalogDocument} data-print-catalog data-locale={locale}>
      <CatalogToolbar locale={locale} pdfHref={pdfHref} />
      <FittingsPrintCatalog locale={locale} styles={styles} />
    </main>
  );
}
